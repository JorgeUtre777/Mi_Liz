import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { PropertyForm } from '@/components/admin/PropertyForm'
import { updateProperty } from '../../actions'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

export default async function EditarPropiedad({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()

  if (!property) notFound()

  const action = async (formData: FormData) => {
    'use server'
    return updateProperty(id, formData)
  }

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
        <h1 className="text-2xl font-semibold text-white">Editar Propiedad</h1>
        <p className="text-gray-500 text-sm mt-1 truncate">{property.title}</p>
      </div>

      <PropertyForm property={property} action={action} submitLabel="Guardar Cambios" />
    </div>
  )
}
