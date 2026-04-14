export type PropertyType =
  | 'apartamento'
  | 'casa'
  | 'villa'
  | 'penthouse'
  | 'loft'
  | 'local_comercial'
  | 'terreno'
  | 'oficina'
  | 'otro'

export type OperationType = 'venta' | 'alquiler'
export type PropertyStatus = 'activo' | 'vendido' | 'alquilado' | 'oculto'
export type PropertyCondition = 'nuevo' | 'usado' | 'remodelado'
export type FurnishedStatus = 'amueblado' | 'semi_amueblado' | 'sin_amueblar'
export type CurrencyType = 'USD' | 'VES' | 'EUR'
export type UserRole = 'admin' | 'superadmin'

export interface Property {
  id: string
  created_at: string
  updated_at: string
  title: string
  slug: string
  description: string
  operation_type: OperationType
  property_type: PropertyType
  status: PropertyStatus
  featured: boolean
  price: number
  currency: CurrencyType
  maintenance_fee: number | null
  sector: string
  city: string
  state: string
  address: string | null
  bedrooms: number
  bathrooms: number
  half_bathrooms: number
  parking: number
  area_m2: number
  plot_area_m2: number | null
  floor: number | null
  total_floors: number | null
  year_built: number | null
  condition: PropertyCondition | null
  furnished: FurnishedStatus | null
  amenities: string[]
  features: string[]
  main_image_url: string
  gallery_urls: string[]
  created_by: string | null
}

export interface Profile {
  id: string
  email: string
  full_name: string | null
  role: UserRole
  invited_by: string | null
  created_at: string
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartamento: 'Apartamento',
  casa: 'Casa',
  villa: 'Villa',
  penthouse: 'Penthouse',
  loft: 'Loft',
  local_comercial: 'Local Comercial',
  terreno: 'Terreno',
  oficina: 'Oficina',
  otro: 'Otro',
}

export const OPERATION_TYPE_LABELS: Record<OperationType, string> = {
  venta: 'Venta',
  alquiler: 'Alquiler',
}

export const STATUS_LABELS: Record<PropertyStatus, string> = {
  activo: 'Activo',
  vendido: 'Vendido',
  alquilado: 'Alquilado',
  oculto: 'Oculto',
}

export const CONDITION_LABELS: Record<PropertyCondition, string> = {
  nuevo: 'Nuevo',
  usado: 'Usado',
  remodelado: 'Remodelado',
}

export const FURNISHED_LABELS: Record<FurnishedStatus, string> = {
  amueblado: 'Amueblado',
  semi_amueblado: 'Semi-amueblado',
  sin_amueblar: 'Sin amueblar',
}

export const AMENITIES_OPTIONS = [
  'Piscina',
  'Gimnasio',
  'Área de BBQ / Parrillera',
  'Salón de Fiestas',
  'Seguridad 24/7',
  'Portero / Vigilancia',
  'Ascensor',
  'Zona de Juegos Infantiles',
  'Cancha de Tenis',
  'Cancha Múltiple',
  'Sauna / Spa',
  'Jacuzzi Comunitario',
  'Lavandería Común',
  'Maletero / Depósito Común',
  'Estacionamiento de Visitas',
  'Club House',
  'Jardines Comunes',
  'Salón de Negocios',
] as const

export const FEATURES_OPTIONS = [
  'Aire Acondicionado',
  'Calefacción',
  'Cocina Equipada',
  'Closets Empotrados',
  'Balcón / Terraza Privada',
  'Jacuzzi Privado',
  'Vista Panorámica',
  'Home Office / Estudio',
  'Cuarto de Servicio',
  'Lavandería Privada',
  'Bodega / Depósito Privado',
  'Planta Eléctrica',
  'Tanque de Agua',
  'Panel Solar',
  'Internet / Fibra Óptica',
  'Sistema de Alarma',
  'Cámaras de Seguridad',
  'Domótica / Smart Home',
  'Terraza / Azotea Privada',
  'Jardín Privado',
  'Piscina Privada',
] as const
