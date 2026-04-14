import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Mail, MapPin, Phone } from 'lucide-react'

export function Footer() {
    const whatsappUrl = 'https://wa.me/584247092095?text=Hola%20Lizia,%20me%20gustar%C3%ADa%20recibir%20asesor%C3%ADa%20inmobiliaria.'

    return (
        <>
            {/* Pre-footer CTA */}
            <section className="relative overflow-hidden bg-zinc-900 border-t border-white/5 py-20 px-4">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

                <div className="container mx-auto flex flex-col items-center text-center relative z-10">
                    <span className="text-amber-500 text-xs uppercase tracking-[0.3em] font-medium mb-4">¿Lista para dar el siguiente paso?</span>
                    <h2 className="text-3xl md:text-5xl font-light text-white mb-4 max-w-2xl leading-tight">
                        Tu propiedad ideal <br />
                        <span className="font-bold italic">te está esperando</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-xl mb-10 font-light leading-relaxed">
                        Habla directamente con Lizia Carolina y recibe atención personalizada. Sin intermediarios, sin demoras.
                    </p>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-10 py-4 rounded-xl font-medium tracking-wide transition-all shadow-[0_0_30px_rgba(37,211,102,0.25)] hover:shadow-[0_0_40px_rgba(37,211,102,0.4)] active:scale-95 text-sm uppercase"
                    >
                        <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Contactar por WhatsApp
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer id="contacto" className="bg-zinc-950 px-4 py-16 border-t border-white/5">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-block mb-5">
                            <Image
                                src="/0406.png"
                                alt="Mi Liz Real Estate"
                                width={176}
                                height={62}
                                className="h-[53px] w-auto object-contain"
                            />
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Especialistas en propiedades de lujo y oportunidades de inversión inmobiliaria exclusivas para clientes exigentes.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://www.instagram.com/liziaginmoblanc/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram de Mi Liz Real Estate"
                                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-amber-500/50 hover:bg-amber-500/10 transition-all"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-white/50 text-[10px] font-semibold uppercase tracking-[0.3em] mb-6">Navegación</h4>
                        <ul className="space-y-3.5">
                            <li><a href="#inicio" className="text-gray-500 hover:text-amber-400 text-sm transition-colors">Inicio</a></li>
                            <li><a href="#propiedades" className="text-gray-500 hover:text-amber-400 text-sm transition-colors">Propiedades Destacadas</a></li>
                            <li><a href="#propiedades" className="text-gray-500 hover:text-amber-400 text-sm transition-colors">Ventas</a></li>
                            <li><a href="#propiedades" className="text-gray-500 hover:text-amber-400 text-sm transition-colors">Alquileres</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white/50 text-[10px] font-semibold uppercase tracking-[0.3em] mb-6">Contacto Directo</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-amber-500/70 shrink-0 mt-0.5" />
                                <a href="tel:+584247092095" className="text-gray-500 hover:text-amber-400 transition-colors text-sm">
                                    +58 424-7092095
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-amber-500/70 shrink-0 mt-0.5" />
                                <a href="mailto:lizcarogomez18@gmail.com" className="text-gray-500 hover:text-amber-400 transition-colors text-sm">
                                    lizcarogomez18@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-amber-500/70 shrink-0 mt-0.5" />
                                <span className="text-gray-500 text-sm">San Cristóbal, Edo. Táchira</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="container mx-auto mt-14 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/20 text-xs text-center md:text-left tracking-wide">
                        &copy; {new Date().getFullYear()} Mi Liz Real Estate &middot; Inmoblanc Bienes Raíces. Todos los derechos reservados.
                    </p>
                    <p className="text-white/10 text-xs tracking-widest uppercase">San Cristóbal · Venezuela</p>
                </div>
            </footer>
        </>
    )
}
