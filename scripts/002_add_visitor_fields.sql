-- Add new columns for visitor information
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS age integer;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS address text;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS is_resident boolean DEFAULT false;
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS id_photo_url text;

-- Make stall_name and stall_number nullable since this is now a visitor system
ALTER TABLE tenants ALTER COLUMN stall_name DROP NOT NULL;
ALTER TABLE tenants ALTER COLUMN stall_number DROP NOT NULL;
