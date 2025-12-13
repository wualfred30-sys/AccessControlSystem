-- Add raffle system fields to tenants table
ALTER TABLE tenants
ADD COLUMN IF NOT EXISTS raffle_serial_number TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS raffle_enrolled_at TIMESTAMPTZ;

-- Create index for faster raffle queries
CREATE INDEX IF NOT EXISTS idx_tenants_raffle_serial ON tenants(raffle_serial_number);

-- Create function to generate unique raffle serial number
CREATE OR REPLACE FUNCTION generate_raffle_serial()
RETURNS TEXT AS $$
DECLARE
  new_serial TEXT;
  serialExists BOOLEAN;
BEGIN
  LOOP
    -- Format: MCF-2025-XXXXXX (MCF = Mabalacat Christmas Festival, 6 random alphanumeric)
    new_serial := 'MCF-2025-' || UPPER(SUBSTR(MD5(RANDOM()::TEXT), 1, 6));
    
    SELECT EXISTS(SELECT 1 FROM tenants WHERE raffle_serial_number = new_serial) INTO serialExists;
    
    IF NOT serialExists THEN
      RETURN new_serial;
    END IF;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-generate raffle serial on new registration
CREATE OR REPLACE FUNCTION auto_assign_raffle_serial()
RETURNS TRIGGER AS $$
BEGIN
  -- Only assign raffle serial if ID was scanned (id_photo_url is not null) and not a dependent
  IF NEW.id_photo_url IS NOT NULL AND NEW.guardian_id IS NULL THEN
    NEW.raffle_serial_number := generate_raffle_serial();
    NEW.raffle_enrolled_at := NOW();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing trigger if exists and create new one
DROP TRIGGER IF EXISTS trigger_auto_raffle_serial ON tenants;
CREATE TRIGGER trigger_auto_raffle_serial
  BEFORE INSERT ON tenants
  FOR EACH ROW
  EXECUTE FUNCTION auto_assign_raffle_serial();
