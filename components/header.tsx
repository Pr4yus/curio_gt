import Link from "next/link"
import Image from "next/image"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-40 h-12">
            <Image src="/images/image.png" alt="Curio GT Logo" fill className="object-contain" priority />
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#catalog" className="text-sm font-medium hover:text-brand-pink transition-colors">
            Catálogo
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-brand-pink transition-colors">
            Sobre Nosotros
          </Link>
          <Link
            href="https://wa.me/50251354143"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-navy text-brand-cyan px-5 py-2 rounded-full text-sm font-bold hover:bg-brand-navy/90 transition-all transform hover:scale-105"
          >
            Contáctanos
          </Link>
        </nav>
      </div>
    </header>
  )
}
