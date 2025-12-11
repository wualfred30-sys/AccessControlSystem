-- Add dependent tracking fields to tenants table
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS guardian_id UUID REFERENCES tenants(id) ON DELETE SET NULL;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS dependent_type TEXT CHECK (dependent_type IN ('minor', 'senior'));
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS date_of_birth DATE;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS visit_count INTEGER DEFAULT 0;

-- Create index for faster guardian lookups
CREATE INDEX IF NOT EXISTS idx_tenants_guardian_id ON tenants(guardian_id);
