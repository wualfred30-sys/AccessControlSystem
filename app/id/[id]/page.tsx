import { createClient } from "@/lib/supabase/server"
import { DigitalIDCard } from "@/components/digital-id-card"
import Link from "next/link"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function DigitalIDPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: tenant, error } = await supabase.from("tenants").select("*").eq("id", id).maybeSingle()

  if (error || !tenant) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-800 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Visitor Not Found</h1>
          <p className="text-gray-600 mb-6">
            The visitor ID you are looking for does not exist or may have been deleted.
          </p>
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white">Return to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

  const { data: dependents } = await supabase
    .from("tenants")
    .select("*")
    .eq("guardian_id", tenant.id)
    .order("created_at", { ascending: true })

  let guardian = null
  if (tenant.guardian_id) {
    const { data: guardianData } = await supabase.from("tenants").select("*").eq("id", tenant.guardian_id).maybeSingle()
    guardian = guardianData
  }

  return <DigitalIDCard tenant={tenant} dependents={dependents || []} guardian={guardian} />
}
