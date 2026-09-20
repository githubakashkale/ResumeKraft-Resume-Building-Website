-- ============================================
-- ResumeKraft — Expand application statuses
-- Run once in the Supabase SQL Editor (non-destructive).
-- Adds: interested, assessment, withdrawn
-- ============================================

ALTER TABLE applications DROP CONSTRAINT IF EXISTS applications_status_check;
ALTER TABLE applications ADD CONSTRAINT applications_status_check
  CHECK (status IN (
    'interested',
    'saved',
    'applied',
    'assessment',
    'viewed',
    'shortlisted',
    'interview',
    'offered',
    'rejected',
    'withdrawn'
  ));
