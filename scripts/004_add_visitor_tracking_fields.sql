-- Add email field and visit tracking for the visitor system
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS visit_count integer DEFAULT 1;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS date_of_birth date;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS guardian_id uuid REFERENCES tenants(id);
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS is_dependent boolean DEFAULT false;
