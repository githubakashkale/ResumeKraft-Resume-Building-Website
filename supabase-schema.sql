-- ============================================
-- ResumeKraft — Supabase Database Schema
-- Run this in the Supabase SQL Editor
-- ============================================

-- 1. Profiles (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  current_designation TEXT,
  experience_years INTEGER,
  target_role TEXT,
  notice_period TEXT,
  current_ctc TEXT,
  expected_ctc TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'starter', 'weekly_pro', 'monthly_pro', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium')),
  plan_expires_at TIMESTAMPTZ,
  downloads_used INTEGER DEFAULT 0,
  downloads_limit INTEGER DEFAULT 0,
  ai_creations_used INTEGER DEFAULT 0,
  ai_creations_limit INTEGER DEFAULT 0,
  free_tailors_used INTEGER DEFAULT 0,
  free_tailors_limit INTEGER DEFAULT 3,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Base Resumes
CREATE TABLE IF NOT EXISTS resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  raw_text TEXT,
  structured_data JSONB,
  source TEXT DEFAULT 'manual' CHECK (source IN ('upload_pdf', 'upload_docx', 'manual', 'linkedin')),
  is_master BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tailored Resume Versions
CREATE TABLE IF NOT EXISTS tailored_resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  base_resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
  job_title TEXT NOT NULL,
  company_name TEXT,
  job_description TEXT,
  mode TEXT NOT NULL CHECK (mode IN ('it_services', 'product', 'government', 'fresher', 'startup')),
  tailored_data JSONB NOT NULL,
  ats_score INTEGER,
  ats_feedback JSONB,
  cover_letter TEXT,
  template TEXT DEFAULT 'athens' CHECK (template IN ('athens', 'paris', 'amsterdam', 'stockholm', 'berlin', 'new_york', 'london', 'helsinki', 'prague', 'shanghai', 'brussels', 'vienna', 'sydney', 'santiago', 'tokyo', 'chicago', 'griffin', 'lincoln_park', 'marion', 'passaic', 'cleanblue', 'corporate', 'general_ats', 'professional_man', 'taxes', 'tokio', 'modern', 'classic', 'minimal', 'professional', 'creative')),
  download_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Application Tracker
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tailored_resume_id UUID REFERENCES tailored_resumes(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  job_title TEXT NOT NULL,
  platform TEXT CHECK (platform IN ('linkedin', 'indeed', 'glassdoor', 'naukri', 'company_portal', 'foundit', 'instahyre', 'other')),
  status TEXT DEFAULT 'applied' CHECK (status IN ('interested', 'saved', 'applied', 'assessment', 'viewed', 'shortlisted', 'interview', 'offered', 'rejected', 'withdrawn')),
  applied_at TIMESTAMPTZ,
  follow_up_date TIMESTAMPTZ,
  salary_range TEXT,
  job_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Payment Records
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  amount INTEGER NOT NULL,
  currency TEXT DEFAULT 'INR',
  plan TEXT NOT NULL CHECK (plan IN ('starter', 'weekly_pro', 'monthly_pro', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium')),
  duration_days INTEGER NOT NULL,
  status TEXT DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Row Level Security
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tailored_resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only access their own profile
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Resumes: users can CRUD their own resumes
DROP POLICY IF EXISTS "Users can CRUD own resumes" ON resumes;
CREATE POLICY "Users can CRUD own resumes" ON resumes FOR ALL USING (auth.uid() = user_id);

-- Tailored Resumes: users can CRUD their own
DROP POLICY IF EXISTS "Users can CRUD own tailored resumes" ON tailored_resumes;
CREATE POLICY "Users can CRUD own tailored resumes" ON tailored_resumes FOR ALL USING (auth.uid() = user_id);

-- Applications: users can CRUD their own
DROP POLICY IF EXISTS "Users can CRUD own applications" ON applications;
CREATE POLICY "Users can CRUD own applications" ON applications FOR ALL USING (auth.uid() = user_id);

-- Payments: users can read their own payments. Payment writes are server-side only.
DROP POLICY IF EXISTS "Users can read own payments" ON payments;
DROP POLICY IF EXISTS "Users can insert own payments" ON payments;
DROP POLICY IF EXISTS "Users can update own payments" ON payments;
CREATE POLICY "Users can read own payments" ON payments FOR SELECT USING (auth.uid() = user_id);

-- Block browser clients from editing subscription fields. Payment APIs use the service role key.
CREATE OR REPLACE FUNCTION prevent_user_subscription_updates()
RETURNS TRIGGER AS $$
DECLARE
  jwt_role text := coalesce(
    auth.role(),
    current_setting('request.jwt.claim.role', true),
    ''
  );
BEGIN
  -- Allow service_role (payment verify API). Block end-user JWT updates to plan fields.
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

-- ============================================
-- Auto-create profile on signup
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop if exists to avoid errors on re-run
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- Indexes for performance
-- ============================================

CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_tailored_resumes_user_id ON tailored_resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_applications_user_id ON applications(user_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);

-- ============================================
-- Updated_at trigger
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_resumes_updated_at ON resumes;
CREATE TRIGGER update_resumes_updated_at
  BEFORE UPDATE ON resumes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_applications_updated_at ON applications;
CREATE TRIGGER update_applications_updated_at
  BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
