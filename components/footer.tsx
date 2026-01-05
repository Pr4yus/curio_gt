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
              <a href="#" className="hover:text-brand-pink transition-colors">
                Inicio
              </a>
            </li>
            <li>
              <a href="#catalog" className="hover:text-brand-pink transition-colors">
                Catálogo
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand-pink transition-colors">
                Preguntas Frecuentes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand-pink transition-colors">
                Envíos
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-bold">Síguenos</h4>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center hover:bg-brand-pink transition-all"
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
