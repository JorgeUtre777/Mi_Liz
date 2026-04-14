import { createClient } from '@/lib/supabase/server'
import { inviteAdmin, revokeAdmin } from './actions'
import { Users, UserPlus, ShieldCheck, Trash2 } from 'lucide-react'

export default async function UsuariosPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: myProfile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user!.id)
    .single()

  const isSuperAdmin = myProfile?.role === 'superadmin'

  const { data: admins } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: true })

  const list = admins ?? []

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Gestión de Usuarios</h1>
        <p className="text-gray-500 text-sm mt-1">
          Administra quién tiene acceso al panel
        </p>
      </div>

      {/* Invite form — only superadmins */}
      {isSuperAdmin ? (
        <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-1 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-amber-500" />
            Invitar Nuevo Administrador
          </h2>
          <p className="text-gray-500 text-xs mb-5">
            Le llegará un correo para que establezca su contraseña y pueda ingresar.
          </p>
          <form action={inviteAdmin} className="flex flex-col sm:flex-row gap-3">
            <input
              name="full_name"
              type="text"
              required
              placeholder="Nombre completo"
              className="flex-1 bg-zinc-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="correo@ejemplo.com"
              className="flex-1 bg-zinc-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors whitespace-nowrap"
            >
              Invitar
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-white/5 rounded-2xl p-5 mb-8 flex items-center gap-3 text-gray-500 text-sm">
          <ShieldCheck className="w-5 h-5 text-amber-500/50 shrink-0" />
          Solo el Super Administrador puede invitar o revocar usuarios.
        </div>
      )}

      {/* Admins list */}
      <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 flex items-center gap-2">
          <Users className="w-4 h-4 text-gray-500" />
          <h2 className="text-white font-medium text-sm">
            {list.length} administrador{list.length !== 1 ? 'es' : ''}
          </h2>
        </div>

        <div className="divide-y divide-white/5">
          {list.map((admin) => (
            <div key={admin.id} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <span className="text-amber-400 text-sm font-bold">
                    {(admin.full_name || admin.email)[0].toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">{admin.full_name || '—'}</p>
                  <p className="text-gray-500 text-xs truncate">{admin.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                  admin.role === 'superadmin'
                    ? 'text-amber-400 border-amber-500/30 bg-amber-500/10'
                    : 'text-gray-400 border-white/10 bg-white/5'
                }`}>
                  {admin.role === 'superadmin' ? 'Super Admin' : 'Admin'}
                </span>

                {isSuperAdmin && admin.id !== user!.id && (
                  <form action={async () => { 'use server'; await revokeAdmin(admin.id) }}>
                    <button
                      type="submit"
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-400 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-red-500/10"
                      onClick={(e) => {
                        if (!confirm(`¿Revocar acceso a ${admin.email}? No podrán ingresar más al panel.`)) {
                          e.preventDefault()
                        }
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Revocar
                    </button>
                  </form>
                )}

                {admin.id === user!.id && (
                  <span className="text-[10px] text-gray-600 italic">Tú</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
