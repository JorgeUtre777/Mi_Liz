import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { PlusCircle, Pencil, Trash2, Eye, EyeOff } from 'lucide-react'
import { deleteProperty } from './actions'
import { STATUS_LABELS, OPERATION_TYPE_LABELS, PROPERTY_TYPE_LABELS } from '@/lib/supabase/types'

export default async function PropiedadesPage() {
  const supabase = await createClient()
  const { data: properties } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })

  const list = properties ?? []

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold text-white">Propiedades</h1>
          <p className="text-gray-500 text-sm mt-1">{list.length} propiedad{list.length !== 1 ? 'es' : ''} en total</p>
        </div>
        <Link
          href="/admin/propiedades/nueva"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
        >
          <PlusCircle className="w-4 h-4" />
          Nueva Propiedad
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="bg-zinc-900 border border-white/5 rounded-2xl p-16 text-center">
          <p className="text-gray-500 mb-4">Aún no hay propiedades.</p>
          <Link href="/admin/propiedades/nueva" className="text-amber-500 hover:text-amber-400 text-sm transition-colors">
            Agrega la primera propiedad
          </Link>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-6 py-4 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Propiedad</th>
                  <th className="text-left px-6 py-4 text-[10px] font-semibold text-gray-500 uppercase tracking-widest hidden md:table-cell">Tipo</th>
                  <th className="text-left px-6 py-4 text-[10px] font-semibold text-gray-500 uppercase tracking-widest hidden sm:table-cell">Precio</th>
                  <th className="text-left px-6 py-4 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Estado</th>
                  <th className="text-right px-6 py-4 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {list.map((p) => (
                  <tr key={p.id} className="hover:bg-white/2 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {p.main_image_url && (
                          <div
                            className="w-12 h-10 rounded-lg bg-zinc-800 bg-cover bg-center shrink-0 border border-white/5"
                            style={{ backgroundImage: `url(${p.main_image_url})` }}
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-white text-sm font-medium truncate max-w-[200px]">{p.title}</p>
                          <p className="text-gray-500 text-xs mt-0.5">{p.sector}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <div className="space-y-1">
                        <span className="text-xs text-gray-400">
                          {PROPERTY_TYPE_LABELS[p.property_type as keyof typeof PROPERTY_TYPE_LABELS]}
                        </span>
                        <br />
                        <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                          p.operation_type === 'venta' ? 'text-blue-400' : 'text-purple-400'
                        }`}>
                          {OPERATION_TYPE_LABELS[p.operation_type as keyof typeof OPERATION_TYPE_LABELS]}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="text-white text-sm font-semibold">
                        {p.currency} {p.price.toLocaleString('en-US')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium ${
                        p.status === 'activo'
                          ? 'text-green-400 border-green-500/20 bg-green-500/10'
                          : p.status === 'oculto'
                          ? 'text-gray-400 border-white/10 bg-white/5'
                          : 'text-amber-400 border-amber-500/20 bg-amber-500/10'
                      }`}>
                        {p.status === 'activo' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {STATUS_LABELS[p.status as keyof typeof STATUS_LABELS]}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/propiedades/${p.id}/editar`}
                          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-amber-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-amber-500/10"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Editar
                        </Link>
                        <form action={async () => { 'use server'; await deleteProperty(p.id) }}>
                          <button
                            type="submit"
                            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/10"
                            onClick={(e) => {
                              if (!confirm(`¿Seguro que quieres eliminar "${p.title}"? Esta acción no se puede deshacer.`)) {
                                e.preventDefault()
                              }
                            }}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Eliminar
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
