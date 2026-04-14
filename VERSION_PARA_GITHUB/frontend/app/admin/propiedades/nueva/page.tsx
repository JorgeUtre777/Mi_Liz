import { PropertyForm } from '@/components/admin/PropertyForm'
import { createProperty } from '../actions'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default function NuevaPropiedad() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <Link
          href="/admin/propiedades"
          className="inline-flex items-center text-sm text-gray-500 hover:text-amber-400 transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Volver a propiedades
        </Link>
        <h1 className="text-2xl font-semibold text-white">Nueva Propiedad</h1>
        <p className="text-gray-500 text-sm mt-1">Completa todas las secciones para publicar la propiedad</p>
      </div>

      <PropertyForm action={createProperty} submitLabel="Publicar Propiedad" />
    </div>
  )
}
