-- ============================================
-- ResumeKraft — Micro-Pricing Migration
-- Run once in the Supabase SQL Editor.
-- Wraps updates in trigger disable/enable
-- to avoid the subscription protection trigger.
-- ============================================

-- 1. Temporarily disable the subscription-protection trigger
ALTER TABLE profiles DISABLE TRIGGER prevent_user_subscription_updates;

-- 2. Update plan constraints to include legacy plan IDs
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_plan_check;
ALTER TABLE profiles ADD CONSTRAINT profiles_plan_check
  CHECK (plan IN ('free', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

ALTER TABLE payments DROP CONSTRAINT IF EXISTS payments_plan_check;
ALTER TABLE payments ADD CONSTRAINT payments_plan_check
  CHECK (plan IN ('two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

-- 3. Set new default for free users (3 AI credits)
ALTER TABLE profiles ALTER COLUMN free_tailors_limit SET DEFAULT 3;

-- 4. Reduce free users to 3 AI credits (they may have had more from an earlier default)
UPDATE profiles
SET free_tailors_limit = 3
WHERE plan = 'free' AND free_tailors_limit > 3;

-- 5. Existing legacy paid users retain their current access
UPDATE profiles
SET free_tailors_limit = 999999
WHERE plan IN ('basic', 'premium');

-- 6. Re-enable the trigger
ALTER TABLE profiles ENABLE TRIGGER prevent_user_subscription_updates;
