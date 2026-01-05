import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Rocket, Flag, Zap } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-brand-navy text-white py-20 px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Curiosidades que alegran el día.
            </h1>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16 px-4 max-w-4xl mx-auto">
          <div className="space-y-12">
            {/* Main Text */}
            <div className="text-center space-y-6">
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Creemos que los objetos cotidianos no tienen por qué ser aburridos. 
                En <span className="text-brand-cyan font-bold">Curio</span>
                <span className="text-brand-pink font-bold">.gt</span> transformamos 
                lo ordinario en extraordinario.
              </p>
            </div>

            {/* What makes us different */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-brand-navy text-center">
                ¿Qué nos hace diferentes?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white rounded-3xl p-8 shadow-lg border hover:shadow-xl transition-shadow text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-cyan/10 rounded-full flex items-center justify-center mx-auto">
                    <Rocket className="w-8 h-8 text-brand-cyan" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">Selección Única</h3>
                  <p className="text-muted-foreground">
                    Solo traemos productos que nos emocionan.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-3xl p-8 shadow-lg border hover:shadow-xl transition-shadow text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto">
                    <Flag className="w-8 h-8 text-brand-pink" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">100% Chapín</h3>
                  <p className="text-muted-foreground">
                    Entendemos lo que buscas y te atendemos como amigos.
                  </p>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-3xl p-8 shadow-lg border hover:shadow-xl transition-shadow text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-navy/10 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="w-8 h-8 text-brand-navy" />
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy">Sin Complicaciones</h3>
                  <p className="text-muted-foreground">
                    Ves lo que te gusta, nos escribes y es tuyo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
