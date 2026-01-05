import Link from "next/link"
import { Instagram, Facebook, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-brand-cyan">Curio.gt</h3>
          <p className="text-brand-cyan/70 max-w-xs">
            Descubriendo para ti las curiosidades más geniales. Somos tu tienda de confianza para gadgets y regalos
            únicos en Guatemala.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-bold">Navegación</h4>
          <ul className="space-y-2 text-brand-cyan/70">
            <li>
              <Link href="/" className="hover:text-brand-pink transition-colors">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/#catalog" className="hover:text-brand-pink transition-colors">
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-pink transition-colors">
                Sobre Nosotros
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-bold">Síguenos</h4>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/curioo.gt/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all opacity-50 cursor-not-allowed"
              aria-label="Facebook - Próximamente"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/50251354143"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-brand-cyan/50 mt-4">
            © {new Date().getFullYear()} Curio GT. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
