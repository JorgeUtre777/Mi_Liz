import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { PropertySection } from '@/components/PropertySection'
import { StatsSection } from '@/components/StatsSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col text-gray-100 selection:bg-amber-500/30 selection:text-amber-200">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section id="inicio" className="relative h-[90vh] min-h-[640px] w-full flex items-start md:items-center justify-center overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Propiedad de lujo Mi Liz Real Estate"
            fill
            className="object-cover scale-105"
            priority
            sizes="100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/40 to-zinc-950/90 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/60 via-transparent to-transparent z-10" />

          <div className="container mx-auto px-4 relative z-20 flex flex-col items-center text-center pt-6 md:pt-0">
            <div className="mb-6">
              <Image
                src="/0406.webp"
                alt="Mi Liz Real Estate"
                width={360}
                height={128}
                className="h-28 w-auto object-contain opacity-90 drop-shadow-2xl"
              />
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-3 leading-[1.05] max-w-5xl drop-shadow-2xl">
              Encuentra el hogar <br className="hidden md:block" />
              donde empieza{' '}
              <em className="font-bold not-italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                tu historia
              </em>
            </h1>

            <p className="text-base md:text-lg text-gray-300/80 max-w-xl mb-6 font-light leading-relaxed tracking-wide">
              Propiedades exclusivas de venta y alquiler en las mejores zonas de San Cristóbal, Táchira.
            </p>

            <a
              href="#propiedades"
              className="group inline-flex items-center gap-3 px-10 py-4 border border-amber-500/50 hover:border-amber-400 hover:bg-amber-500/10 text-amber-400 hover:text-amber-300 font-medium tracking-[0.2em] uppercase transition-all rounded-full text-sm active:scale-95"
            >
              Explorar Propiedades
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </section>

        <StatsSection />
        <PropertySection />
      </main>

      <Footer />
    </div>
  )
}
