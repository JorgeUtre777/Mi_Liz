'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { slugify } from '@/lib/supabase/utils'
import type { PropertyType, OperationType, PropertyStatus, PropertyCondition, FurnishedStatus, CurrencyType } from '@/lib/supabase/types'

export async function createProperty(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autorizado' }

  const title = formData.get('title') as string
  const baseSlug = slugify(title)

  // Ensure unique slug
  let slug = baseSlug
  let counter = 1
  while (true) {
    const { data: existing } = await supabase
      .from('properties')
      .select('id')
      .eq('slug', slug)
      .single()
    if (!existing) break
    slug = `${baseSlug}-${counter++}`
  }

  const amenities = formData.getAll('amenities') as string[]
  const features = formData.getAll('features') as string[]
  const galleryUrls = formData.getAll('gallery_urls') as string[]

  const propertyData = {
    title,
    slug,
    description: formData.get('description') as string,
    operation_type: formData.get('operation_type') as OperationType,
    property_type: formData.get('property_type') as PropertyType,
    status: (formData.get('status') as PropertyStatus) || 'activo',
    featured: formData.get('featured') === 'true',
    price: parseFloat(formData.get('price') as string),
    currency: (formData.get('currency') as CurrencyType) || 'USD',
    maintenance_fee: formData.get('maintenance_fee') ? parseFloat(formData.get('maintenance_fee') as string) : null,
    sector: formData.get('sector') as string,
    city: (formData.get('city') as string) || 'San Cristóbal',
    state: (formData.get('state') as string) || 'Táchira',
    address: formData.get('address') as string || null,
    bedrooms: parseInt(formData.get('bedrooms') as string) || 0,
    bathrooms: parseInt(formData.get('bathrooms') as string) || 0,
    half_bathrooms: parseInt(formData.get('half_bathrooms') as string) || 0,
    parking: parseInt(formData.get('parking') as string) || 0,
    area_m2: parseFloat(formData.get('area_m2') as string),
    plot_area_m2: formData.get('plot_area_m2') ? parseFloat(formData.get('plot_area_m2') as string) : null,
    floor: formData.get('floor') ? parseInt(formData.get('floor') as string) : null,
    total_floors: formData.get('total_floors') ? parseInt(formData.get('total_floors') as string) : null,
    year_built: formData.get('year_built') ? parseInt(formData.get('year_built') as string) : null,
    condition: formData.get('condition') as PropertyCondition || null,
    furnished: formData.get('furnished') as FurnishedStatus || null,
    amenities,
    features,
    main_image_url: formData.get('main_image_url') as string,
    gallery_urls: galleryUrls,
    created_by: user.id,
  }

  const { error } = await supabase.from('properties').insert(propertyData)

  if (error) {
    return { error: `Error al crear la propiedad: ${error.message}` }
  }

  revalidatePath('/admin/propiedades')
  revalidatePath('/')
  redirect('/admin/propiedades')
}

export async function updateProperty(id: string, formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autorizado' }

  const amenities = formData.getAll('amenities') as string[]
  const features = formData.getAll('features') as string[]
  const galleryUrls = formData.getAll('gallery_urls') as string[]

  const propertyData = {
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    operation_type: formData.get('operation_type') as OperationType,
    property_type: formData.get('property_type') as PropertyType,
    status: formData.get('status') as PropertyStatus,
    featured: formData.get('featured') === 'true',
    price: parseFloat(formData.get('price') as string),
    currency: formData.get('currency') as CurrencyType,
    maintenance_fee: formData.get('maintenance_fee') ? parseFloat(formData.get('maintenance_fee') as string) : null,
    sector: formData.get('sector') as string,
    city: formData.get('city') as string,
    state: formData.get('state') as string,
    address: formData.get('address') as string || null,
    bedrooms: parseInt(formData.get('bedrooms') as string) || 0,
    bathrooms: parseInt(formData.get('bathrooms') as string) || 0,
    half_bathrooms: parseInt(formData.get('half_bathrooms') as string) || 0,
    parking: parseInt(formData.get('parking') as string) || 0,
    area_m2: parseFloat(formData.get('area_m2') as string),
    plot_area_m2: formData.get('plot_area_m2') ? parseFloat(formData.get('plot_area_m2') as string) : null,
    floor: formData.get('floor') ? parseInt(formData.get('floor') as string) : null,
    total_floors: formData.get('total_floors') ? parseInt(formData.get('total_floors') as string) : null,
    year_built: formData.get('year_built') ? parseInt(formData.get('year_built') as string) : null,
    condition: formData.get('condition') as PropertyCondition || null,
    furnished: formData.get('furnished') as FurnishedStatus || null,
    amenities,
    features,
    main_image_url: formData.get('main_image_url') as string,
    gallery_urls: galleryUrls,
  }

  const { error } = await supabase
    .from('properties')
    .update(propertyData)
    .eq('id', id)

  if (error) {
    return { error: `Error al actualizar: ${error.message}` }
  }

  revalidatePath('/admin/propiedades')
  revalidatePath('/')
  redirect('/admin/propiedades')
}

export async function deleteProperty(id: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'No autorizado' }

  const { error } = await supabase.from('properties').delete().eq('id', id)

  if (error) {
    return { error: `Error al eliminar: ${error.message}` }
  }

  revalidatePath('/admin/propiedades')
  revalidatePath('/')
}

export async function uploadImages(files: File[], folder = 'properties') {
  const supabase = await createClient()
  const uploadedUrls: string[] = []

  for (const file of files) {
    const ext = file.name.split('.').pop()
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    const { error } = await supabase.storage
      .from('property-images')
      .upload(fileName, file, { upsert: false })

    if (error) continue

    const { data } = supabase.storage
      .from('property-images')
      .getPublicUrl(fileName)

    uploadedUrls.push(data.publicUrl)
  }

  return uploadedUrls
}
