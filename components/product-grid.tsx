"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Instagram, MessageCircle, Facebook, Info } from "lucide-react"

const PRODUCTS = [
  {
    id: 1,
    name: "Poncho Shark Surf",
    description:
      "Poncho de microfibra para niños con diseño de tiburón surfista. Secado rápido y ultra suave, ideal para la piscina o playa.",
    price: "Q125",
    image: "/shark-poncho.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 2,
    name: "Peluche Stitch Edition",
    description: "El experimento 626 llegó para quedarse. Peluche suave de alta calidad, perfecto para regalar.",
    price: "Q145",
    image: "/stitch-plush.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 3,
    name: "Oso de Peluche Love Light",
    description:
      "Oso de peluche rosa que brilla. Su corazón se ilumina con colores suaves, creando un ambiente mágico.",
    price: "Q185",
    image: "/glowing-bear.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 4,
    name: "TV Retro Phone Stand",
    description:
      "Transforma tu celular en una televisión retro. Funciona como caja de pañuelos y soporte para ver tus series favoritas.",
    price: "Q95",
    image: "/retro-tv-stand.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 5,
    name: "Hand Sign Car LED",
    description:
      "Exprésate en el tráfico con este accesorio LED para auto. Control remoto para diferentes señales de mano.",
    price: "Q210",
    image: "/car-hand-led.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 6,
    name: "Burger Lunch Box",
    description: "¡La lonchera más divertida! Con múltiples capas para separar tus alimentos, incluye cubiertos.",
    price: "Q85",
    image: "/burger-lunchbox.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 7,
    name: "Hair Stylist 3-in-1",
    description: "Seca, peina y da volumen en un solo paso. Diseño ergonómico para un acabado de salón en casa.",
    price: "Q275",
    image: "/hair-dryer-brush.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
  {
    id: 8,
    name: "Space Rocket Poncho",
    description: "Para los pequeños astronautas. Poncho con capucha de diseño espacial, ideal para después del baño.",
    price: "Q125",
    image: "/rocket-poncho.jpg",
    socialLinks: {
      instagram: "#",
      whatsapp: "https://wa.me/50212345678",
      facebook: "#",
    },
  },
]

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<(typeof PRODUCTS)[0] | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            className="group relative bg-white rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="aspect-square relative overflow-hidden bg-muted">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-brand-pink text-white px-3 py-1 rounded-full font-bold text-sm">
                {product.price}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-pink transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{product.description}</p>
              <Button
                variant="outline"
                className="w-full rounded-full border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white group-hover:border-brand-pink group-hover:bg-brand-pink bg-transparent"
              >
                <Info className="w-4 h-4 mr-2" />
                Ver Detalles
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        {selectedProduct && (
          <DialogContent className="sm:max-w-2xl rounded-3xl p-0 overflow-hidden border-none bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-square md:aspect-auto">
                <Image
                  src={selectedProduct.image || "/placeholder.svg"}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-3xl font-bold text-brand-navy">{selectedProduct.name}</DialogTitle>
                  <div className="text-2xl font-bold text-brand-pink mt-2">{selectedProduct.price}</div>
                  <DialogDescription className="text-base pt-4 leading-relaxed">
                    {selectedProduct.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <p className="text-sm font-semibold text-brand-navy uppercase tracking-wider">
                    ¿Te interesa? Contáctanos:
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    <Button asChild className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-xl h-12">
                      <a href={selectedProduct.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Comprar por WhatsApp
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#E1306C] text-[#E1306C] hover:bg-[#E1306C] hover:text-white font-bold rounded-xl h-12 bg-transparent"
                    >
                      <a href={selectedProduct.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-5 h-5 mr-2" />
                        Ver en Instagram
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#1877F2] text-[#1877F2] hover:bg-[#1877F2] hover:text-white font-bold rounded-xl h-12 bg-transparent"
                    >
                      <a href={selectedProduct.socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                        <Facebook className="w-5 h-5 mr-2" />
                        Ver en Facebook
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  )
}
