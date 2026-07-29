-- ============================================
-- ResumeKraft — Subscription Usage System Migration
-- Run once in the Supabase SQL Editor.
-- ============================================

-- 1. Temporarily disable the subscription-protection trigger
ALTER TABLE profiles DISABLE TRIGGER IF EXISTS prevent_user_subscription_updates;

-- 2. Add usage tracking columns to profiles table if they don't exist
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS downloads_used INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS downloads_limit INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS ai_creations_used INTEGER DEFAULT 0;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS ai_creations_limit INTEGER DEFAULT 0;

-- 3. Update plan constraints to support starter, weekly_pro, monthly_pro
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_plan_check;
ALTER TABLE profiles ADD CONSTRAINT profiles_plan_check
  CHECK (plan IN ('free', 'starter', 'weekly_pro', 'monthly_pro', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

ALTER TABLE payments DROP CONSTRAINT IF EXISTS payments_plan_check;
ALTER TABLE payments ADD CONSTRAINT payments_plan_check
  CHECK (plan IN ('starter', 'weekly_pro', 'monthly_pro', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

-- 4. Set defaults for free tier
UPDATE profiles
SET downloads_limit = 0,
    ai_creations_limit = 0
WHERE plan = 'free';

-- 5. Re-enable the trigger
ALTER TABLE profiles ENABLE TRIGGER IF EXISTS prevent_user_subscription_updates;
