'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 60)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isMobileMenuOpen])

    const closeMenu = () => setIsMobileMenuOpen(false)

    return (
        <>
            <header className={`sticky top-0 z-50 w-full border-b transition-all duration-500 ${
                isScrolled
                    ? 'bg-zinc-950 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-black/40 border-white/5 backdrop-blur-md'
            }`}>
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/0406.webp"
                            alt="Mi Liz Real Estate"
                            width={230}
                            height={80}
                            className="h-16 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-8 items-center">
                        <Link href="#inicio" className="text-xs font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-[0.15em]">Inicio</Link>
                        <Link href="#propiedades" className="text-xs font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-[0.15em]">Propiedades</Link>
                        <span className="text-xs font-medium text-white/20 uppercase tracking-[0.15em] cursor-not-allowed select-none" title="Próximamente">Sobre Mí</span>
                        <Link href="#contacto" className="text-xs font-medium text-gray-400 hover:text-white transition-colors uppercase tracking-[0.15em]">Contacto</Link>
                        <a
                            href="https://wa.me/584247092095?text=Hola%20Lizia,%20estoy%20interesada%20en%20una%20de%20tus%20propiedades."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2 border border-amber-500/60 hover:border-amber-500 hover:bg-amber-500/10 text-amber-400 hover:text-amber-300 text-xs font-medium rounded-full transition-all tracking-[0.15em] uppercase active:scale-95"
                        >
                            Asesoría
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-300 hover:text-white active:scale-90 transition-transform"
                        onClick={() => setIsMobileMenuOpen(prev => !prev)}
                        aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
                            onClick={closeMenu}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="fixed top-20 left-0 w-full z-50 bg-zinc-950 border-b border-white/10 shadow-2xl py-10 px-6 md:hidden"
                        >
                            <nav className="flex flex-col gap-7 items-center">
                                <Link href="#inicio" onClick={closeMenu} className="text-base font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-[0.2em]">Inicio</Link>
                                <Link href="#propiedades" onClick={closeMenu} className="text-base font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-[0.2em]">Propiedades</Link>
                                <span className="text-base font-medium text-white/20 uppercase tracking-[0.2em] cursor-not-allowed select-none">Sobre Mí</span>
                                <Link href="#contacto" onClick={closeMenu} className="text-base font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-[0.2em]">Contacto</Link>
                                <a
                                    href="https://wa.me/584247092095?text=Hola%20Lizia,%20estoy%20interesada%20en%20una%20de%20tus%20propiedades."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeMenu}
                                    className="w-full text-center py-4 mt-2 bg-amber-600 hover:bg-amber-500 text-white font-medium rounded-xl transition-all shadow-[0_0_20px_rgba(217,119,6,0.25)] active:scale-95 tracking-[0.15em] uppercase text-sm"
                                >
                                    Asesoría Inmediata
                                </a>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
