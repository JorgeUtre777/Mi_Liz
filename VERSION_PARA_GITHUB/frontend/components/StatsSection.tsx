'use client'

import { useEffect, useRef } from 'react'

const stats = [
    { value: 50,  prefix: '',  suffix: '+',  label: 'Propiedades Gestionadas' },
    { value: 5,   prefix: '$', suffix: 'M+', label: 'En Portafolio' },
    { value: 100, prefix: '',  suffix: '%',  label: 'Clientes Satisfechos' },
    { value: 8,   prefix: '',  suffix: '+',  label: 'Años de Experiencia' },
]

export function StatsSection() {
    const containerRef = useRef<HTMLDivElement>(null)
    const animated = useRef(false)

    useEffect(() => {
        const el = containerRef.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting || animated.current) return
                animated.current = true
                observer.disconnect()

                stats.forEach((stat, i) => {
                    const node = el.querySelector<HTMLElement>(`[data-stat="${i}"]`)
                    if (!node) return

                    const duration = 1600;
                    const delay = i * 180;

                    setTimeout(() => {
                        let startTime: number | null = null;
                        const step = (timestamp: number) => {
                            if (!startTime) startTime = timestamp;
                            const progress = Math.min((timestamp - startTime) / duration, 1);
                            
                            // Cubic out easing
                            const easeProgress = 1 - Math.pow(1 - progress, 3);
                            
                            const currentVal = Math.floor(easeProgress * stat.value);
                            if (node) {
                                node.textContent = `${stat.prefix}${currentVal}${stat.suffix}`;
                            }
                            
                            if (progress < 1) {
                                requestAnimationFrame(step);
                            } else if (node) {
                                node.textContent = `${stat.prefix}${stat.value}${stat.suffix}`;
                            }
                        };
                        requestAnimationFrame(step);
                    }, delay);
                })
            },
            { threshold: 0.4 }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <section className="relative border-y border-white/5 py-16 md:py-20 px-4 bg-zinc-900/30">
            {/* Top decorative line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

            <div ref={containerRef} className="container mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="flex flex-col items-center text-center gap-3">
                            {/* Animated number */}
                            <span
                                data-stat={i}
                                className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-500 tabular-nums leading-none"
                                style={{ fontFamily: 'var(--font-serif)' }}
                            >
                                {stat.prefix}0{stat.suffix}
                            </span>
                            {/* Divider */}
                            <span className="w-8 h-px bg-amber-500/30" />
                            {/* Label */}
                            <span className="text-gray-500 text-xs uppercase tracking-[0.2em] leading-relaxed">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
        </section>
    )
}
