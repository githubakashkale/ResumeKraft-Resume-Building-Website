-- ============================================
-- ResumeKraft — Protect download / AI creation usage columns
-- Run once in the Supabase SQL Editor (non-destructive).
-- ============================================
-- Extends prevent_user_subscription_updates so browser JWT clients cannot
-- inflate downloads_limit / reset downloads_used / AI creation counters.
-- Payment APIs continue to update via service_role.

CREATE OR REPLACE FUNCTION prevent_user_subscription_updates()
RETURNS TRIGGER AS $$
DECLARE
  jwt_role text := coalesce(
    auth.role(),
    current_setting('request.jwt.claim.role', true),
    ''
  );
BEGIN
  IF jwt_role IS DISTINCT FROM 'service_role'
     AND jwt_role IS DISTINCT FROM 'postgres'
     AND (
       OLD.plan IS DISTINCT FROM NEW.plan OR
       OLD.plan_expires_at IS DISTINCT FROM NEW.plan_expires_at OR
       OLD.free_tailors_used IS DISTINCT FROM NEW.free_tailors_used OR
       OLD.free_tailors_limit IS DISTINCT FROM NEW.free_tailors_limit OR
       OLD.downloads_used IS DISTINCT FROM NEW.downloads_used OR
       OLD.downloads_limit IS DISTINCT FROM NEW.downloads_limit OR
       OLD.ai_creations_used IS DISTINCT FROM NEW.ai_creations_used OR
       OLD.ai_creations_limit IS DISTINCT FROM NEW.ai_creations_limit
     ) THEN
    RAISE EXCEPTION 'Subscription and usage fields can only be updated by trusted server code';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS prevent_user_subscription_updates ON profiles;
CREATE TRIGGER prevent_user_subscription_updates
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION prevent_user_subscription_updates();
