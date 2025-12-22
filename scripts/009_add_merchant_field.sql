-- Add is_merchant field for Middle East visitor segregation
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS is_merchant BOOLEAN DEFAULT FALSE;

-- Create index for faster filtering
CREATE INDEX IF NOT EXISTS idx_tenants_is_merchant ON tenants(is_merchant);
