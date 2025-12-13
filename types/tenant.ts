export interface Tenant {
  id: string
  tenant_name: string
  stall_name?: string | null
  stall_number?: string | null
  contact_number?: string | null
  status: string
  created_at?: string
  age?: number | null
  address?: string | null
  is_resident?: boolean
  id_photo_url?: string | null
  barangay?: string | null
  guardian_id?: string | null
  dependent_type?: "minor" | "senior" | null
  email?: string | null
  date_of_birth?: string | null
  visit_count?: number | null
  raffle_serial_number?: string | null
  raffle_enrolled_at?: string | null
}
