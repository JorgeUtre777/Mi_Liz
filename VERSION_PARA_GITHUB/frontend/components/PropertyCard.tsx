'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Bed, Bath, Maximize, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Property } from '@/lib/supabase/types'

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const images = [property.main_image_url, ...property.gallery_urls].filter(Boolean)
  const [currentIndex, setCurrentIndex] = useState(0)

  const prev = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    setCurrentIndex(i => (i - 1 + images.length) % images.length)
  }
  const next = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    setCurrentIndex(i => (i + 1) % images.length)
  }
  const goTo = (e: React.MouseEvent, idx: number) => {
    e.preventDefault(); e.stopPropagation()
    setCurrentIndex(idx)
  }

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block bg-zinc-900/50 border border-white/5 overflow-hidden rounded-xl hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/5 backdrop-blur-sm"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-amber-500 text-zinc-950 text-xs font-bold px-3 py-1 uppercase tracking-widest rounded shadow-lg">
            {property.operation_type}
          </span>
        </div>
        <div className="absolute top-4 right-4 z-20">
          <span className="bg-black/60 text-white backdrop-blur-md text-sm font-semibold px-3 py-1 rounded border border-white/10">
            {property.currency} {property.price.toLocaleString('en-US')}
          </span>
        </div>

        {images.map((src, idx) => (
          <Image
            key={idx}
            src={src}
            alt={`${property.title} - foto ${idx + 1}`}
            fill
            className={`object-cover transition-opacity duration-500 ${idx === currentIndex ? 'opacity-100' : 'opacity-0'} group-hover:scale-105`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/20 to-transparent z-10 pointer-events-none" />

        {images.length > 1 && (
          <>
            <button onClick={prev} aria-label="Imagen anterior" className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:bg-black/80 active:scale-90 transition-opacity">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={next} aria-label="Siguiente imagen" className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:bg-black/80 active:scale-90 transition-opacity">
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        <div className="absolute bottom-0 left-0 w-full p-4 z-20">
          {images.length > 1 && (
            <div className="flex gap-1.5 mb-2">
              {images.map((_, idx) => (
                <button key={idx} onClick={(e) => goTo(e, idx)} aria-label={`Foto ${idx + 1}`} className={`h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-5 bg-amber-500' : 'w-1.5 bg-white/40'}`} />
              ))}
            </div>
          )}
          <h3 className="text-xl font-medium text-white line-clamp-1">{property.title}</h3>
          <p className="text-gray-300 text-sm flex items-center gap-1 mt-1">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="truncate">{property.sector}</span>
          </p>
        </div>
      </div>

      {/* Specs row */}
      <div className="p-5 flex justify-between items-center border-t border-white/5 bg-zinc-950/50">
        <div className="flex gap-6">
          <div className="flex items-center gap-2" title="Habitaciones">
            <Bed className="w-5 h-5 text-amber-500/70" />
            <span className="text-sm font-medium text-white">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-2" title="Baños">
            <Bath className="w-5 h-5 text-amber-500/70" />
            <span className="text-sm font-medium text-white">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-2" title="m²">
            <Maximize className="w-5 h-5 text-amber-500/70" />
            <span className="text-sm font-medium text-white">{property.area_m2} <span className="text-xs text-gray-500">m²</span></span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-white group-hover:bg-amber-600 group-hover:border-amber-500 transition-colors shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
