-- ResumeKraft micro-pricing rollout. Run once in the Supabase SQL Editor.
-- Legacy plan IDs remain allowed so existing paid users keep their access.

ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_plan_check;
ALTER TABLE profiles ADD CONSTRAINT profiles_plan_check
  CHECK (plan IN ('free', 'two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

ALTER TABLE payments DROP CONSTRAINT IF EXISTS payments_plan_check;
ALTER TABLE payments ADD CONSTRAINT payments_plan_check
  CHECK (plan IN ('two_day', 'seven_day', 'monthly', 'ninety_day', 'annual', 'basic', 'premium'));

ALTER TABLE profiles ALTER COLUMN free_tailors_limit SET DEFAULT 3;

UPDATE profiles
SET free_tailors_limit = 3
WHERE plan = 'free' AND free_tailors_limit > 3;

-- Existing legacy paid users retain their current access.
UPDATE profiles
SET free_tailors_limit = 999999
