-- Run this in the Supabase SQL Editor so payment verify can update profiles.plan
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
       OLD.free_tailors_limit IS DISTINCT FROM NEW.free_tailors_limit
     ) THEN
    RAISE EXCEPTION 'Subscription fields can only be updated by trusted server code';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
