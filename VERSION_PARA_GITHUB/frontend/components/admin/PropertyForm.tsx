'use client'

import { useState } from 'react'
import { ImageUploader } from './ImageUploader'
import {
  AMENITIES_OPTIONS,
  FEATURES_OPTIONS,
  type Property,
} from '@/lib/supabase/types'
import {
  Info,
  DollarSign,
  MapPin,
  Home,
  CheckSquare,
  FileText,
  Camera,
} from 'lucide-react'

interface PropertyFormProps {
  property?: Property
  action: (formData: FormData) => Promise<{ error?: string } | void>
  submitLabel: string
}

const SECTIONS = [
  { id: 'basica', label: 'Información Básica', icon: Info },
  { id: 'precio', label: 'Precio', icon: DollarSign },
  { id: 'ubicacion', label: 'Ubicación', icon: MapPin },
  { id: 'caracteristicas', label: 'Características', icon: Home },
  { id: 'amenidades', label: 'Amenidades', icon: CheckSquare },
  { id: 'descripcion', label: 'Descripción', icon: FileText },
  { id: 'fotos', label: 'Fotos', icon: Camera },
]

type ImageEntry = { url: string; isMain: boolean }

export function PropertyForm({ property, action, submitLabel }: PropertyFormProps) {
  const [activeSection, setActiveSection] = useState('basica')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState<ImageEntry[]>([])
  const [featured, setFeatured] = useState(property?.featured ?? false)
  const [amenities, setAmenities] = useState<string[]>(property?.amenities ?? [])
  const [features, setFeatures] = useState<string[]>(property?.features ?? [])

  const toggleCheckbox = (
    value: string,
    state: string[],
    setState: (v: string[]) => void
  ) => {
    setState(state.includes(value) ? state.filter(v => v !== value) : [...state, value])
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)

    // Inject checkboxes state
    formData.delete('amenities')
    formData.delete('features')
    amenities.forEach(a => formData.append('amenities', a))
    features.forEach(f => formData.append('features', f))

    // Inject featured
    formData.set('featured', featured ? 'true' : 'false')

    // Validate images
    const mainUrl = images.find(i => i.isMain)?.url
    if (!mainUrl) {
      setError('Debes subir al menos una foto y marcarla como principal.')
      setActiveSection('fotos')
      setLoading(false)
      return
    }
    formData.set('main_image_url', mainUrl)
    formData.delete('gallery_urls')
    images.filter(i => !i.isMain).forEach(i => formData.append('gallery_urls', i.url))

    const result = await action(formData)
    if (result?.error) {
      setError(result.error)
    }
    setLoading(false)
  }

  const inputClass =
    'w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors'
  const selectClass = inputClass + ' cursor-pointer'
  const labelClass = 'block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2'

  return (
    <div className="flex gap-6">
      {/* Sidebar nav */}
      <aside className="hidden lg:flex flex-col gap-1 w-52 shrink-0">
        {SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveSection(id)}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-left transition-all ${
              activeSection === id
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </button>
        ))}
      </aside>

      {/* Mobile section tabs */}
      <div className="lg:hidden w-full">
        <select
          value={activeSection}
          onChange={e => setActiveSection(e.target.value)}
          className={selectClass + ' mb-6'}
        >
          {SECTIONS.map(({ id, label }) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 min-w-0">
        <div className="space-y-8">

          {/* ── INFORMACIÓN BÁSICA ── */}
          <section className={activeSection === 'basica' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Información Básica
            </h2>
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Título de la Propiedad *</label>
                <input
                  name="title"
                  type="text"
                  required
                  defaultValue={property?.title}
                  placeholder="Ej: Espectacular Penthouse con Vista Panorámica"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Tipo de Propiedad *</label>
                  <select name="property_type" required defaultValue={property?.property_type ?? ''} className={selectClass}>
                    <option value="" disabled>Seleccionar...</option>
                    <option value="apartamento">Apartamento</option>
                    <option value="casa">Casa</option>
                    <option value="villa">Villa</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="loft">Loft</option>
                    <option value="local_comercial">Local Comercial</option>
                    <option value="terreno">Terreno</option>
                    <option value="oficina">Oficina</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Tipo de Operación *</label>
                  <select name="operation_type" required defaultValue={property?.operation_type ?? ''} className={selectClass}>
                    <option value="" disabled>Seleccionar...</option>
                    <option value="venta">Venta</option>
                    <option value="alquiler">Alquiler</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Estado *</label>
                  <select name="status" required defaultValue={property?.status ?? 'activo'} className={selectClass}>
                    <option value="activo">Activo (visible al público)</option>
                    <option value="vendido">Vendido</option>
                    <option value="alquilado">Alquilado</option>
                    <option value="oculto">Oculto (no visible)</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Condición</label>
                  <select name="condition" defaultValue={property?.condition ?? ''} className={selectClass}>
                    <option value="">Sin especificar</option>
                    <option value="nuevo">Nuevo / En estreno</option>
                    <option value="usado">Usado</option>
                    <option value="remodelado">Remodelado / Renovado</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Mobiliario</label>
                <select name="furnished" defaultValue={property?.furnished ?? ''} className={selectClass}>
                  <option value="">Sin especificar</option>
                  <option value="amueblado">Amueblado</option>
                  <option value="semi_amueblado">Semi-amueblado</option>
                  <option value="sin_amueblar">Sin amueblar</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={featured}
                      onChange={e => setFeatured(e.target.checked)}
                    />
                    <div className={`w-11 h-6 rounded-full transition-colors ${featured ? 'bg-amber-500' : 'bg-zinc-700'}`} />
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${featured ? 'translate-x-6' : 'translate-x-1'}`} />
                  </div>
                  <div>
                    <span className="text-white text-sm font-medium">Propiedad Destacada</span>
                    <p className="text-gray-500 text-xs">Aparece resaltada en el catálogo</p>
                  </div>
                </label>
              </div>
            </div>
          </section>

          {/* ── PRECIO ── */}
          <section className={activeSection === 'precio' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Precio
            </h2>
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="sm:col-span-2">
                  <label className={labelClass}>Precio *</label>
                  <input
                    name="price"
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    defaultValue={property?.price}
                    placeholder="0.00"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Moneda *</label>
                  <select name="currency" defaultValue={property?.currency ?? 'USD'} className={selectClass}>
                    <option value="USD">USD – Dólares</option>
                    <option value="VES">VES – Bolívares</option>
                    <option value="EUR">EUR – Euros</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Cuota de Mantenimiento (Mensual)</label>
                <input
                  name="maintenance_fee"
                  type="number"
                  min="0"
                  step="0.01"
                  defaultValue={property?.maintenance_fee ?? ''}
                  placeholder="Dejar vacío si no aplica"
                  className={inputClass}
                />
                <p className="text-gray-600 text-xs mt-1.5">En la misma moneda del precio</p>
              </div>
            </div>
          </section>

          {/* ── UBICACIÓN ── */}
          <section className={activeSection === 'ubicacion' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Ubicación
            </h2>
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Sector / Urbanización *</label>
                <input
                  name="sector"
                  type="text"
                  required
                  defaultValue={property?.sector}
                  placeholder="Ej: La Florida, Pirineos, Centro..."
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Ciudad *</label>
                  <input
                    name="city"
                    type="text"
                    required
                    defaultValue={property?.city ?? 'San Cristóbal'}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Estado / Municipio *</label>
                  <input
                    name="state"
                    type="text"
                    required
                    defaultValue={property?.state ?? 'Táchira'}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Dirección Exacta{' '}
                  <span className="text-gray-600 normal-case font-normal">(privada, no se muestra al público)</span>
                </label>
                <input
                  name="address"
                  type="text"
                  defaultValue={property?.address ?? ''}
                  placeholder="Ej: Calle 5, Res. Las Palmas, Piso 3, Apto 3-B"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* ── CARACTERÍSTICAS FÍSICAS ── */}
          <section className={activeSection === 'caracteristicas' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Características Físicas
            </h2>
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { name: 'bedrooms', label: 'Habitaciones', default: property?.bedrooms ?? 0 },
                  { name: 'bathrooms', label: 'Baños Completos', default: property?.bathrooms ?? 0 },
                  { name: 'half_bathrooms', label: 'Medios Baños', default: property?.half_bathrooms ?? 0 },
                  { name: 'parking', label: 'Estacionamientos', default: property?.parking ?? 0 },
                ].map(field => (
                  <div key={field.name}>
                    <label className={labelClass}>{field.label}</label>
                    <input
                      name={field.name}
                      type="number"
                      min="0"
                      defaultValue={field.default}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Área Construida (m²) *</label>
                  <input
                    name="area_m2"
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    defaultValue={property?.area_m2}
                    placeholder="0"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Área de Terreno (m²)</label>
                  <input
                    name="plot_area_m2"
                    type="number"
                    min="0"
                    step="0.01"
                    defaultValue={property?.plot_area_m2 ?? ''}
                    placeholder="Solo para casas / terrenos"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className={labelClass}>Piso / Nivel</label>
                  <input
                    name="floor"
                    type="number"
                    min="0"
                    defaultValue={property?.floor ?? ''}
                    placeholder="Ej: 3"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Pisos Totales (Edificio)</label>
                  <input
                    name="total_floors"
                    type="number"
                    min="1"
                    defaultValue={property?.total_floors ?? ''}
                    placeholder="Ej: 10"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Año de Construcción</label>
                  <input
                    name="year_built"
                    type="number"
                    min="1900"
                    max={new Date().getFullYear()}
                    defaultValue={property?.year_built ?? ''}
                    placeholder="Ej: 2018"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ── AMENIDADES ── */}
          <section className={activeSection === 'amenidades' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Amenidades y Características
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
                  Áreas Comunes del Edificio / Conjunto
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {AMENITIES_OPTIONS.map(option => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        onClick={() => toggleCheckbox(option, amenities, setAmenities)}
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                          amenities.includes(option)
                            ? 'bg-amber-500 border-amber-500'
                            : 'border-white/20 group-hover:border-amber-500/50'
                        }`}
                      >
                        {amenities.includes(option) && (
                          <svg className="w-3 h-3 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span
                        onClick={() => toggleCheckbox(option, amenities, setAmenities)}
                        className={`text-sm transition-colors ${amenities.includes(option) ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
                  Características de la Unidad
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {FEATURES_OPTIONS.map(option => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        onClick={() => toggleCheckbox(option, features, setFeatures)}
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                          features.includes(option)
                            ? 'bg-amber-500 border-amber-500'
                            : 'border-white/20 group-hover:border-amber-500/50'
                        }`}
                      >
                        {features.includes(option) && (
                          <svg className="w-3 h-3 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span
                        onClick={() => toggleCheckbox(option, features, setFeatures)}
                        className={`text-sm transition-colors ${features.includes(option) ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── DESCRIPCIÓN ── */}
          <section className={activeSection === 'descripcion' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Descripción de la Propiedad
            </h2>
            <div>
              <label className={labelClass}>Descripción *</label>
              <textarea
                name="description"
                required
                rows={12}
                defaultValue={property?.description}
                placeholder="Describe la propiedad con detalle: ambientes, acabados, vistas, ventajas de la ubicación, extras..."
                className={inputClass + ' resize-y min-h-[200px] leading-relaxed'}
              />
              <p className="text-gray-600 text-xs mt-1.5">Mientras más detallada la descripción, mejor para los interesados.</p>
            </div>
          </section>

          {/* ── FOTOS ── */}
          <section className={activeSection === 'fotos' ? 'block' : 'hidden'}>
            <h2 className="text-lg font-semibold text-white mb-6 pb-3 border-b border-white/5">
              Galería de Fotos
            </h2>
            <ImageUploader
              initialMainImage={property?.main_image_url}
              initialImages={property?.gallery_urls}
              onChange={setImages}
            />
          </section>
        </div>

        {/* ── Error & Submit ── */}
        <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              {error}
            </p>
          )}

          {/* Section navigation */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex gap-2">
              {SECTIONS.map(({ id }, i) => {
                const current = SECTIONS.findIndex(s => s.id === activeSection)
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveSection(id)}
                    className={`w-2 h-2 rounded-full transition-all ${id === activeSection ? 'bg-amber-500 w-4' : 'bg-white/20'}`}
                  />
                )
              })}
            </div>

            <div className="flex gap-3">
              {/* Previous */}
              {SECTIONS.findIndex(s => s.id === activeSection) > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const i = SECTIONS.findIndex(s => s.id === activeSection)
                    setActiveSection(SECTIONS[i - 1].id)
                  }}
                  className="px-5 py-2.5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 rounded-xl text-sm transition-all"
                >
                  ← Anterior
                </button>
              )}

              {/* Next or Submit */}
              {SECTIONS.findIndex(s => s.id === activeSection) < SECTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    const i = SECTIONS.findIndex(s => s.id === activeSection)
                    setActiveSection(SECTIONS[i + 1].id)
                  }}
                  className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-sm transition-all border border-white/10"
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold rounded-xl text-sm transition-all"
                >
                  {loading ? 'Guardando...' : submitLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
