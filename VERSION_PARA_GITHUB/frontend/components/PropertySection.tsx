'use client'

import { useState, useEffect } from 'react'
import { PropertyCard } from './PropertyCard'
import { Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import type { Property } from '@/lib/supabase/types'

export function PropertySection() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('Todos')

  useEffect(() => {
    const supabase = createClient()
    supabase
      .from('properties')
      .select('*')
      .eq('status', 'activo')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setProperties(data ?? [])
        setLoading(false)
      })
  }, [])

  const filteredProperties = properties.filter(property => {
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      property.title.toLowerCase().includes(q) ||
      property.description.toLowerCase().includes(q) ||
      property.sector.toLowerCase().includes(q)

    const matchesFilter =
      activeFilter === 'Todos' ||
      property.operation_type.toLowerCase() === activeFilter.toLowerCase()

    return matchesSearch && matchesFilter
  })

  return (
    <section id="propiedades" className="py-16 md:py-24 px-4 bg-zinc-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-amber-500 font-semibold tracking-[0.2em] uppercase text-xs mb-2 block">
              Catálogo Exclusivo
            </span>
            <h2 className="text-3xl md:text-5xl font-light text-white">
              Propiedades <span className="font-bold">Destacadas</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="flex items-center bg-zinc-900 border border-white/10 rounded-xl px-4 py-2.5 gap-3 focus-within:border-amber-500/50 transition-colors">
              <Search className="w-4 h-4 text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Buscar por nombre o sector..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white text-sm placeholder-gray-500 focus:outline-none w-full min-w-[160px]"
              />
            </div>

            <div className="flex gap-2">
              {['Todos', 'Venta', 'Alquiler'].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveFilter(type)}
                  className={`px-5 py-2.5 rounded-full border text-sm font-medium tracking-wide transition-all active:scale-95 whitespace-nowrap ${
                    activeFilter === type
                      ? 'border-amber-500 text-amber-500 bg-amber-500/10'
                      : 'border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-80 bg-zinc-900/50 border border-white/5 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                  <motion.div
                    key={property.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))
              ) : (
                <motion.div
                  key="no-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 text-gray-400 border border-white/5 bg-zinc-900/50 rounded-2xl"
                >
                  <p className="text-xl font-light">No se encontraron propiedades.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
