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
}
