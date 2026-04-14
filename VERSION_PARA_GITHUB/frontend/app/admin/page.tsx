import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Building2, Eye, PlusCircle, TrendingUp } from 'lucide-react'
import { STATUS_LABELS } from '@/lib/supabase/types'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { data: properties } = await supabase
    .from('properties')
    .select('id, title, status, price, currency, operation_type, created_at')
    .order('created_at', { ascending: false })

  const total = properties?.length ?? 0
  const activos = properties?.filter(p => p.status === 'activo').length ?? 0
  const ventas = properties?.filter(p => p.operation_type === 'venta').length ?? 0
  const alquileres = properties?.filter(p => p.operation_type === 'alquiler').length ?? 0

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Resumen general de Mi Liz Real Estate</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Propiedades', value: total, icon: Building2, color: 'text-amber-400' },
          { label: 'Propiedades Activas', value: activos, icon: Eye, color: 'text-green-400' },
          { label: 'En Venta', value: ventas, icon: TrendingUp, color: 'text-blue-400' },
          { label: 'En Alquiler', value: alquileres, icon: TrendingUp, color: 'text-purple-400' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-zinc-900 border border-white/5 rounded-2xl p-6">
              <Icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-gray-500 text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {/* Quick action */}
      <div className="mb-8">
        <Link
          href="/admin/propiedades/nueva"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
        >
          <PlusCircle className="w-4 h-4" />
          Agregar Nueva Propiedad
        </Link>
      </div>

      {/* Recent properties */}
      <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="text-white font-medium">Propiedades Recientes</h2>
        </div>
        {properties && properties.length > 0 ? (
          <div className="divide-y divide-white/5">
            {properties.slice(0, 8).map((p) => (
              <div key={p.id} className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-white text-sm font-medium truncate">{p.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {p.currency} {p.price.toLocaleString('en-US')} ·{' '}
                    {p.operation_type === 'venta' ? 'Venta' : 'Alquiler'}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                    p.status === 'activo'
                      ? 'text-green-400 border-green-500/20 bg-green-500/10'
                      : p.status === 'oculto'
                      ? 'text-gray-400 border-white/10 bg-white/5'
                      : 'text-amber-400 border-amber-500/20 bg-amber-500/10'
                  }`}>
                    {STATUS_LABELS[p.status as keyof typeof STATUS_LABELS]}
                  </span>
                  <Link
                    href={`/admin/propiedades/${p.id}/editar`}
                    className="text-gray-500 hover:text-amber-400 text-xs transition-colors"
                  >
                    Editar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center text-gray-600">
            <Building2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No hay propiedades aún.</p>
            <Link href="/admin/propiedades/nueva" className="text-amber-500 text-sm hover:text-amber-400 transition-colors mt-2 inline-block">
              Agrega la primera
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
