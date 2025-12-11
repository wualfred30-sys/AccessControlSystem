-- Drop all existing policies on tenants and recreate them properly
DROP POLICY IF EXISTS "Allow public insert" ON tenants;
DROP POLICY IF EXISTS "Allow public select" ON tenants;
DROP POLICY IF EXISTS "Allow public update" ON tenants;
DROP POLICY IF EXISTS "Allow public delete" ON tenants;
DROP POLICY IF EXISTS "Enable delete for all users" ON tenants;

-- Recreate all policies
CREATE POLICY "Allow public insert" ON tenants FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select" ON tenants FOR SELECT USING (true);
CREATE POLICY "Allow public update" ON tenants FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON tenants FOR DELETE USING (true);
