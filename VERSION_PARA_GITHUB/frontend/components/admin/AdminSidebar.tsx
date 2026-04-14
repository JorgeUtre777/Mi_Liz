'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { logout } from '@/app/admin/actions'
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Users,
  LogOut,
  ExternalLink,
} from 'lucide-react'
import type { Profile } from '@/lib/supabase/types'

interface AdminSidebarProps {
  profile: Profile
}

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/propiedades', label: 'Propiedades', icon: Building2 },
  { href: '/admin/propiedades/nueva', label: 'Nueva Propiedad', icon: PlusCircle },
  { href: '/admin/usuarios', label: 'Usuarios', icon: Users },
]

export function AdminSidebar({ profile }: AdminSidebarProps) {
  const pathname = usePathname()

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <aside className="w-64 shrink-0 bg-zinc-900 border-r border-white/5 flex flex-col min-h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" target="_blank" className="flex items-center gap-2 group">
          <Image
            src="/0406.png"
            alt="Mi Liz Real Estate"
            width={140}
            height={50}
            className="h-10 w-auto object-contain"
          />
          <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-amber-500 transition-colors shrink-0" />
        </Link>
        <p className="text-[10px] text-gray-600 uppercase tracking-widest mt-2">Panel Admin</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.href, item.exact)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User info + logout */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
            <span className="text-amber-400 text-xs font-bold">
              {profile.email[0].toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">{profile.full_name || profile.email}</p>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider">
              {profile.role === 'superadmin' ? 'Super Admin' : 'Admin'}
            </p>
          </div>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Cerrar Sesión
          </button>
        </form>
      </div>
    </aside>
  )
}
