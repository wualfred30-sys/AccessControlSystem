-- Create the tenants table for the Access Control System
CREATE TABLE IF NOT EXISTS tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_name TEXT NOT NULL,
  stall_name TEXT NOT NULL,
  stall_number TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;

-- Allow public read access for QR code scanning (guards need to verify)
CREATE POLICY "Allow public read access" ON tenants 
  FOR SELECT USING (true);

-- Allow public insert for registration
CREATE POLICY "Allow public insert" ON tenants 
  FOR INSERT WITH CHECK (true);

-- Allow public update for status changes
CREATE POLICY "Allow public update" ON tenants 
  FOR UPDATE USING (true);
