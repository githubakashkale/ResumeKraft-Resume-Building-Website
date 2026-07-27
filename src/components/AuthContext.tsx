"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { createClient } from "@/lib/supabase/client";
import type { User, Session } from "@supabase/supabase-js";
import type { UserProfile } from "@/types/subscription";
import { mergeGuestDraft, resetMergedFlag } from "@/lib/merge-guest-draft";

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  session: null,
  loading: true,
  refreshProfile: async () => {},
  signOut: async () => {},
});

export function useUser() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useUser must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchProfile = useCallback(
    async (userId: string) => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userId)
          .single();

        if (error) {
          // Profile might not exist yet (race condition with trigger)
          // Create it manually as fallback
          if (error.code === "PGRST116") {
            const { data: userData } = await supabase.auth.getUser();
            if (userData.user) {
              const { data: newProfile } = await supabase
                .from("profiles")
                .upsert({
                  id: userId,
                  email: userData.user.email,
                  full_name:
                    userData.user.user_metadata?.full_name ||
                    userData.user.user_metadata?.name ||
                    "",
                })
                .select()
                .single();
              setProfile(newProfile as UserProfile);
              return;
            }
          }
          console.error("Error fetching profile:", error);
          return;
        }

        setProfile(data as UserProfile);
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    },
    [supabase]
  );

  const refreshProfile = useCallback(async () => {
    // Always re-read the session so payment handlers don't hit a stale `user` closure.
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    if (currentUser) {
      await fetchProfile(currentUser.id);
    }
  }, [supabase, fetchProfile]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setSession(null);
    resetMergedFlag();
    window.location.href = "/";
  }, [supabase]);

  useEffect(() => {
    // Get initial session — set loading=false as soon as we know auth state,
    // then load the profile in the background (non-blocking).
    const initAuth = async () => {
      try {
        const {
          data: { session: initialSession },
        } = await supabase.auth.getSession();

        setSession(initialSession);
        setUser(initialSession?.user ?? null);
        // ✅ Unblock the UI immediately — profile loads in background
        setLoading(false);

        if (initialSession?.user) {
          // Fire-and-forget: don't await — page renders while this runs
          fetchProfile(initialSession.user.id);
        }
      } catch (err) {
        console.error("Auth init error:", err);
        setLoading(false);
      }
    };

    initAuth();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);

      if (event === "SIGNED_IN" && newSession?.user) {
        await fetchProfile(newSession.user.id);
        // Merge any guest draft built before login
        mergeGuestDraft().catch(() => {});
      } else if (event === "SIGNED_OUT") {
        setProfile(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, fetchProfile]);

  return (
    <AuthContext.Provider
      value={{ user, profile, session, loading, refreshProfile, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
