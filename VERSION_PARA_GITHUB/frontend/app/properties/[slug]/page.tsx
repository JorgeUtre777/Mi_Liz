import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { createClient } from '@/lib/supabase/server'
import {
  Bed, Bath, Maximize, MapPin, ChevronLeft, Car, Share, Heart,
  Building2, Layers, CheckCircle2, Calendar, Wrench, Sofa,
} from 'lucide-react'
import { PROPERTY_TYPE_LABELS, CONDITION_LABELS, FURNISHED_LABELS } from '@/lib/supabase/types'

export const revalidate = 60

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!property) notFound()

  const whatsappMessage = encodeURIComponent(`Hola Lizia, estoy interesado en esta propiedad: ${property.title}`)
  const whatsappUrl = `https://wa.me/584247092095?text=${whatsappMessage}`

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-gray-100 selection:bg-amber-500/30 selection:text-amber-200">
      <Header />

      <main className="pb-24">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-amber-500 hover:text-amber-400 transition-colors uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4 mr-1" /> Volver al Inicio
          </Link>
        </div>

        {/* Hero Image */}
        <div className="container mx-auto px-4 mb-12">
          <div className="relative w-full h-[50vh] min-h-[400px] md:h-[65vh] rounded-2xl overflow-hidden group">
            <Image
              src={property.main_image_url}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Main Info */}
            <div className="flex-1">
              {/* Tags */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="bg-amber-500 text-zinc-950 text-xs font-bold px-3 py-1 uppercase tracking-widest rounded">
                  {property.operation_type}
                </span>
                {property.property_type && (
                  <span className="bg-zinc-800 text-gray-300 text-xs font-medium px-3 py-1 rounded border border-white/10">
                    {PROPERTY_TYPE_LABELS[property.property_type as keyof typeof PROPERTY_TYPE_LABELS]}
                  </span>
                )}
                <span className="text-gray-400 flex items-center gap-1 text-sm font-medium">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  {property.sector}, {property.city}
                </span>
              </div>

              {/* Title + Price */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8 pb-8 border-b border-white/5">
                <h1 className="text-3xl md:text-5xl font-light text-white leading-tight flex-1">
                  {property.title}
                </h1>
                <div className="flex flex-col items-start md:items-end shrink-0">
                  <span className="text-gray-400 text-sm tracking-widest uppercase mb-1">Precio</span>
                  <span className="text-4xl text-amber-500 font-bold tracking-tight">
                    {property.currency} {property.price.toLocaleString('en-US')}
                  </span>
                  {property.maintenance_fee && (
                    <span className="text-gray-500 text-xs mt-1">
                      + {property.currency} {property.maintenance_fee.toLocaleString('en-US')} mantenimiento/mes
                    </span>
                  )}
                </div>
              </div>

              {/* Specs grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                  { icon: Bed, value: property.bedrooms, label: 'Habitaciones' },
                  { icon: Bath, value: property.bathrooms + (property.half_bathrooms ? ` + ${property.half_bathrooms}½` : ''), label: 'Baños' },
                  { icon: Maximize, value: `${property.area_m2}`, label: 'm²' },
                  { icon: Car, value: property.parking, label: 'Estacionamientos' },
                ].map(({ icon: Icon, value, label }) => (
                  <div key={label} className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                    <Icon className="w-8 h-8 text-amber-500 mb-3" />
                    <span className="text-2xl font-bold text-white mb-1">{value}</span>
                    <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
                  </div>
                ))}
              </div>

              {/* Extra details */}
              {(property.property_type || property.condition || property.furnished || property.year_built || property.plot_area_m2 || property.floor) && (
                <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 mb-12">
                  <h2 className="text-lg font-medium text-white mb-4">Detalles Adicionales</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {property.property_type && (
                      <div className="flex items-start gap-2">
                        <Building2 className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Tipo</p>
                          <p className="text-white text-sm">{PROPERTY_TYPE_LABELS[property.property_type as keyof typeof PROPERTY_TYPE_LABELS]}</p>
                        </div>
                      </div>
                    )}
                    {property.condition && (
                      <div className="flex items-start gap-2">
                        <Wrench className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Condición</p>
                          <p className="text-white text-sm">{CONDITION_LABELS[property.condition as keyof typeof CONDITION_LABELS]}</p>
                        </div>
                      </div>
                    )}
                    {property.furnished && (
                      <div className="flex items-start gap-2">
                        <Sofa className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Mobiliario</p>
                          <p className="text-white text-sm">{FURNISHED_LABELS[property.furnished as keyof typeof FURNISHED_LABELS]}</p>
                        </div>
                      </div>
                    )}
                    {property.year_built && (
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Año</p>
                          <p className="text-white text-sm">{property.year_built}</p>
                        </div>
                      </div>
                    )}
                    {property.plot_area_m2 && (
                      <div className="flex items-start gap-2">
                        <Layers className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Terreno</p>
                          <p className="text-white text-sm">{property.plot_area_m2} m²</p>
                        </div>
                      </div>
                    )}
                    {property.floor && (
                      <div className="flex items-start gap-2">
                        <Layers className="w-4 h-4 text-amber-500/70 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">Piso</p>
                          <p className="text-white text-sm">{property.floor}{property.total_floors ? ` de ${property.total_floors}` : ''}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-12">
                <h2 className="text-2xl font-medium text-white mb-6">Descripción de la Propiedad</h2>
                <div className="text-gray-300 font-light leading-relaxed space-y-4 whitespace-pre-line">
                  {property.description}
                </div>
              </div>

              {/* Amenities */}
              {property.amenities?.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-medium text-white mb-6">Áreas Comunes</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.amenities.map((a: string) => (
                      <div key={a} className="flex items-center gap-2.5 bg-zinc-900 border border-white/5 rounded-xl px-4 py-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-gray-300 text-sm">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              {property.features?.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-medium text-white mb-6">Características de la Unidad</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((f: string) => (
                      <div key={f} className="flex items-center gap-2.5 bg-zinc-900 border border-white/5 rounded-xl px-4 py-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-gray-300 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gallery */}
              {property.gallery_urls?.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-2xl font-medium text-white mb-6">Galería</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.gallery_urls.map((url: string, i: number) => (
                      <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden group">
                        <Image
                          src={url}
                          alt={`${property.title} - foto ${i + 2}`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Location placeholder */}
              <div className="mb-12">
                <h2 className="text-2xl font-medium text-white mb-6">Ubicación</h2>
                <div className="bg-zinc-900 w-full h-[300px] rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center relative">
                  <div className="z-10 flex flex-col items-center">
                    <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-4 border border-amber-500/50 backdrop-blur-sm animate-pulse">
                      <MapPin className="w-8 h-8 text-amber-500" />
                    </div>
                    <span className="text-white font-medium tracking-widest drop-shadow-lg">{property.sector}, {property.city}</span>
                    <span className="text-gray-500 text-sm mt-1">Ubicación exacta en tour privado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Sidebar — Desktop */}
            <div className="hidden lg:block w-[380px]">
              <div className="sticky top-28 bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-2xl">
                <h3 className="text-3xl text-amber-500 font-bold mb-2">
                  {property.currency} {property.price.toLocaleString('en-US')}
                </h3>
                <p className="text-gray-400 mb-6 text-sm">{property.title}</p>

                <div className="flex gap-4 mb-8 pb-8 border-b border-white/5">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl transition-colors text-sm font-medium border border-white/5">
                    <Share className="w-4 h-4" /> Compartir
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl transition-colors text-sm font-medium border border-white/5">
                    <Heart className="w-4 h-4" /> Guardar
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-zinc-800 border-2 border-amber-500 overflow-hidden shrink-0">
                    <Image
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                      alt="Lizia Carolina Gómez Quintero"
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Lizia Gómez</h4>
                    <p className="text-amber-500 text-sm">Asesora Inmobiliaria · Inmoblanc</p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 py-4 rounded-xl font-medium tracking-wide transition-colors shadow-[0_0_20px_rgba(37,211,102,0.2)] hover:shadow-[0_0_25px_rgba(37,211,102,0.4)]"
                >
                  <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Me interesa · WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Floating CTA Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full p-4 bg-zinc-950/90 backdrop-blur-md border-t border-white/10 z-50">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-[#25D366] text-white flex items-center justify-center gap-2 py-4 rounded-xl font-medium tracking-wide shadow-[0_0_20px_rgba(37,211,102,0.3)]"
        >
          <svg className="w-6 h-6 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Me interesa · WhatsApp
        </a>
      </div>
    </div>
  )
}
