import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-brand-navy text-white py-16 px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              ¡Descubre curiosidades únicas en <span className="text-brand-cyan">Curio</span>
              <span className="text-brand-pink">.gt</span>!
            </h1>
            <p className="text-lg md:text-xl text-brand-cyan/80 max-w-2xl mx-auto">
              Tu catálogo digital de los artículos más divertidos, útiles y sorprendentes de Guatemala.
            </p>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="py-12 px-4 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-brand-navy">Nuestros Productos</h2>
              <p className="text-muted-foreground">Explora nuestra colección de curiosidades</p>
            </div>
          </div>
          <ProductGrid />
        </section>
      </main>
      <Footer />
    </div>
  )
}
