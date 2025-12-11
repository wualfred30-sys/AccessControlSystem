-- Add DELETE policy for tenants table to allow public deletion
-- This is needed for the Sentry dashboard delete functionality

CREATE POLICY "Allow public delete" ON public.tenants
FOR DELETE
USING (true);
