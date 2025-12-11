import { createBrowserClient as createSupabaseBrowserClient } from "@supabase/ssr"

const supabaseUrl = "https://bbrxxfzabdixruclxwjm.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJicnh4ZnphYmRpeHJ1Y2x4d2ptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxOTkxMTgsImV4cCI6MjA4MDc3NTExOH0.uyVXPfVVXN4vvAjzX5jGGy9qOkzlbOXFVIEMtb-6ODA"

export function createBrowserClient() {
  return createSupabaseBrowserClient(supabaseUrl, supabaseAnonKey)
}

export function createClient() {
  return createSupabaseBrowserClient(supabaseUrl, supabaseAnonKey)
}
