-- Add country_of_origin column for foreign visitor tracking
ALTER TABLE tenants ADD COLUMN IF NOT EXISTS country_of_origin TEXT;

-- Create index for filtering by country
CREATE INDEX IF NOT EXISTS idx_tenants_country_of_origin ON tenants(country_of_origin);

-- Comment for documentation
COMMENT ON COLUMN tenants.country_of_origin IS 'Country of origin for foreign visitors. Middle East countries auto-flag is_merchant=true';
