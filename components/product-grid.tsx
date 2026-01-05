"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Instagram, MessageCircle, Facebook, Info, Package } from "lucide-react"

interface Product {
  id: number
  name: string
  description: string
  price: string
  image: string
  stock: number
  available: boolean
}

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/curioo.gt/",
  whatsapp: "https://wa.me/50251354143",
  facebook: "#", // Próximamente
}

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden border shadow-sm animate-pulse">
            <div className="aspect-square bg-muted" />
            <div className="p-6 space-y-3">
              <div className="h-6 bg-muted rounded" />
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-10 bg-muted rounded" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className={`group relative bg-white rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${!product.available ? 'opacity-75' : ''}`}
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
              {/* Stock indicator */}
              {!product.available && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                    Agotado
                  </span>
                </div>
              )}
              {product.available && product.stock <= 3 && product.stock > 0 && (
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  ¡Últimos {product.stock}!
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-pink transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{product.description}</p>
              <Button
                variant="outline"
                className="w-full rounded-full border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white group-hover:border-brand-pink group-hover:bg-brand-pink bg-transparent"
                disabled={!product.available}
              >
                <Info className="w-4 h-4 mr-2" />
                {product.available ? 'Ver Detalles' : 'Sin Stock'}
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
                {!selectedProduct.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
                      Agotado
                    </span>
                  </div>
                )}
              </div>
              <div className="p-8 flex flex-col justify-center">
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-3xl font-bold text-brand-navy">{selectedProduct.name}</DialogTitle>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-2xl font-bold text-brand-pink">{selectedProduct.price}</span>
                    {selectedProduct.available ? (
                      <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        {selectedProduct.stock} disponibles
                      </span>
                    ) : (
                      <span className="text-sm text-red-600 bg-red-100 px-2 py-1 rounded-full">
                        Sin stock
                      </span>
                    )}
                  </div>
                  <DialogDescription className="text-base pt-4 leading-relaxed">
                    {selectedProduct.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  <p className="text-sm font-semibold text-brand-navy uppercase tracking-wider">
                    {selectedProduct.available ? '¿Te interesa? Contáctanos:' : 'Consulta disponibilidad:'}
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    <Button
                      asChild
                      className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-xl h-12"
                    >
                      <a
                        href={`${SOCIAL_LINKS.whatsapp}?text=¡Hola! Me interesa el producto: ${selectedProduct.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-5 h-5 mr-2" />
                        {selectedProduct.available ? 'Comprar por WhatsApp' : 'Consultar por WhatsApp'}
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#E1306C] text-[#E1306C] hover:bg-[#E1306C] hover:text-white font-bold rounded-xl h-12 bg-transparent"
                    >
                      <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-5 h-5 mr-2" />
                        Ver en Instagram
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#1877F2] text-[#1877F2] hover:bg-[#1877F2] hover:text-white font-bold rounded-xl h-12 bg-transparent opacity-50 cursor-not-allowed"
                      disabled
                    >
                      <span>
                        <Facebook className="w-5 h-5 mr-2" />
                        Facebook - Próximamente
                      </span>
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
