'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function inviteAdmin(formData: FormData) {
  const supabase = await createClient()
  const adminClient = createAdminClient()

  // Only superadmins can invite
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autorizado' }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'superadmin') {
    return { error: 'Solo el administrador principal puede invitar usuarios.' }
  }

  const email = formData.get('email') as string
  const fullName = formData.get('full_name') as string

  // Create auth user and send invite email
  const { data: newUser, error: createError } = await adminClient.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName },
  })

  if (createError) {
    return { error: `Error al invitar: ${createError.message}` }
  }

  // Create profile for the new admin
  const { error: profileError } = await adminClient
    .from('profiles')
    .insert({
      id: newUser.user.id,
      email,
      full_name: fullName,
      role: 'admin',
      invited_by: user.id,
    })

  if (profileError) {
    return { error: `Error al crear perfil: ${profileError.message}` }
  }

  revalidatePath('/admin/usuarios')
  return { success: true }
}

export async function revokeAdmin(targetId: string) {
  const supabase = await createClient()
  const adminClient = createAdminClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autorizado' }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'superadmin') {
    return { error: 'Solo el administrador principal puede revocar accesos.' }
  }

  if (targetId === user.id) {
    return { error: 'No puedes revocar tu propio acceso.' }
  }

  await adminClient.from('profiles').delete().eq('id', targetId)
  await adminClient.auth.admin.deleteUser(targetId)

  revalidatePath('/admin/usuarios')
  return { success: true }
}

export async function getAllAdmins() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: true })
  return data ?? []
}
