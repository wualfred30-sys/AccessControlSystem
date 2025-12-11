-- Add barangay column to tenants table for better analytics
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS barangay text;

-- Create index for faster barangay filtering
CREATE INDEX IF NOT EXISTS idx_tenants_barangay ON tenants(barangay);

-- Create index for faster date filtering (for "today" queries)
CREATE INDEX IF NOT EXISTS idx_tenants_created_at ON tenants(created_at);
