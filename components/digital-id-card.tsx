"use client"

import { ArrowLeft, User, MapPin, Phone, Calendar, Users, UserCheck, Ticket } from "lucide-react"
import Link from "next/link"
import QRCode from "react-qr-code"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Tenant } from "@/types/tenant"

interface DigitalIDCardProps {
  tenant: Tenant
  dependents?: Tenant[]
  guardian?: Tenant | null
}

export function DigitalIDCard({ tenant, dependents = [], guardian }: DigitalIDCardProps) {
  return (
    <main className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </Link>

        <Card className="overflow-hidden">
          <div className={`px-6 py-4 text-center ${tenant.is_resident ? "bg-green-600" : "bg-blue-600"}`}>
            <h1 className="text-xl font-bold text-white">VISITOR ID</h1>
            <p className="text-sm text-white/80">Amusement Park Access</p>
          </div>

          <CardContent className="p-6 space-y-6">
            {tenant.id_photo_url && (
              <div className="flex justify-center">
                <img
                  src={tenant.id_photo_url || "/placeholder.svg"}
                  alt="ID Photo"
                  className="w-32 h-32 object-cover rounded-full border-4 border-muted"
                />
              </div>
            )}

            {/* QR Code */}
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-xl">
                <QRCode value={tenant.id} size={160} level="H" />
              </div>
            </div>

            {tenant.raffle_serial_number && (
              <div className="bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-300 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Ticket className="h-5 w-5 text-amber-600" />
                  <p className="text-sm font-medium text-amber-700">Raffle Entry</p>
                </div>
                <p className="text-2xl font-bold text-amber-800 tracking-wider font-mono">
                  {tenant.raffle_serial_number}
                </p>
                {tenant.raffle_enrolled_at && (
                  <p className="text-xs text-amber-600 mt-1">
                    Enrolled: {new Date(tenant.raffle_enrolled_at).toLocaleDateString()}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <User className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                  <p className="font-semibold text-foreground text-lg">{tenant.tenant_name}</p>
                </div>
              </div>

              {tenant.age && (
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <Calendar className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Age</p>
                    <p className="font-semibold text-foreground text-lg">{tenant.age} years old</p>
                  </div>
                </div>
              )}

              {tenant.address && (
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <MapPin className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="font-semibold text-foreground">{tenant.address}</p>
                  </div>
                </div>
              )}

              {tenant.contact_number && (
                <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contact Number</p>
                    <p className="font-semibold text-foreground text-lg">{tenant.contact_number}</p>
                  </div>
                </div>
              )}

              {guardian && (
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <UserCheck className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-purple-600">Guardian/Accompanying Adult</p>
                    <p className="font-semibold text-purple-800">{guardian.tenant_name}</p>
                  </div>
                </div>
              )}

              {dependents.length > 0 && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <p className="text-sm font-medium text-blue-800">Accompanying Dependents ({dependents.length})</p>
                  </div>
                  <div className="space-y-2">
                    {dependents.map((dep) => (
                      <div key={dep.id} className="flex items-center justify-between text-sm bg-white p-2 rounded">
                        <span className="font-medium text-foreground">{dep.tenant_name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{dep.age} yrs</span>
                          <Badge
                            variant="outline"
                            className={
                              dep.dependent_type === "minor"
                                ? "bg-blue-100 text-blue-700 border-blue-300 text-xs"
                                : "bg-purple-100 text-purple-700 border-purple-300 text-xs"
                            }
                          >
                            {dep.dependent_type === "minor" ? "Minor" : "Senior"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <Badge
                variant="outline"
                className={
                  tenant.is_resident
                    ? "bg-green-100 text-green-700 border-green-300"
                    : "bg-blue-100 text-blue-700 border-blue-300"
                }
              >
                {tenant.is_resident ? "Mabalacat Resident" : "Non-Resident"}
              </Badge>
              {tenant.dependent_type && (
                <Badge
                  variant="outline"
                  className={
                    tenant.dependent_type === "minor"
                      ? "bg-blue-100 text-blue-700 border-blue-300"
                      : "bg-purple-100 text-purple-700 border-purple-300"
                  }
                >
                  {tenant.dependent_type === "minor" ? "Minor" : "Senior"} Dependent
                </Badge>
              )}
              <Badge variant={tenant.status === "active" ? "default" : "destructive"} className="text-sm">
                {tenant.status?.toUpperCase()}
              </Badge>
            </div>

            <p className="text-center text-xs text-muted-foreground font-mono">ID: {tenant.id}</p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
