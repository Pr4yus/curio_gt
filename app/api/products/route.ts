import { NextResponse } from 'next/server'

// Interface for product data
export interface Product {
    id: number
    name: string
    description: string
    price: string
    image: string
    stock: number
    available: boolean
}

// Google Sheets public URL (CSV export format)
// Instructions:
// 1. Create a Google Sheet with columns: id, name, description, price, image, stock
// 2. File > Share > Publish to web > Select CSV format
// 3. Copy the URL and paste below
const SHEETS_URL = process.env.GOOGLE_SHEETS_URL || ''

// Fallback products when Sheets is not configured
const FALLBACK_PRODUCTS: Product[] = [
    {
        id: 1,
        name: "Poncho Shark Surf",
        description: "Poncho de microfibra para niños con diseño de tiburón surfista. Secado rápido y ultra suave, ideal para la piscina o playa.",
        price: "Q125",
        image: "/shark-poncho.jpg",
        stock: 10,
        available: true,
    },
    {
        id: 2,
        name: "Peluche Stitch Edition",
        description: "El experimento 626 llegó para quedarse. Peluche suave de alta calidad, perfecto para regalar.",
        price: "Q145",
        image: "/stitch-plush.jpg",
        stock: 5,
        available: true,
    },
    {
        id: 3,
        name: "Oso de Peluche Love Light",
        description: "Oso de peluche rosa que brilla. Su corazón se ilumina con colores suaves, creando un ambiente mágico.",
        price: "Q185",
        image: "/glowing-bear.jpg",
        stock: 3,
        available: true,
    },
    {
        id: 4,
        name: "TV Retro Phone Stand",
        description: "Transforma tu celular en una televisión retro. Funciona como caja de pañuelos y soporte para ver tus series favoritas.",
        price: "Q95",
        image: "/retro-tv-stand.jpg",
        stock: 8,
        available: true,
    },
    {
        id: 5,
        name: "Hand Sign Car LED",
        description: "Exprésate en el tráfico con este accesorio LED para auto. Control remoto para diferentes señales de mano.",
        price: "Q210",
        image: "/car-hand-led.jpg",
        stock: 0,
        available: false,
    },
    {
        id: 6,
        name: "Burger Lunch Box",
        description: "¡La lonchera más divertida! Con múltiples capas para separar tus alimentos, incluye cubiertos.",
        price: "Q85",
        image: "/burger-lunchbox.jpg",
        stock: 12,
        available: true,
    },
    {
        id: 7,
        name: "Hair Stylist 3-in-1",
        description: "Seca, peina y da volumen en un solo paso. Diseño ergonómico para un acabado de salón en casa.",
        price: "Q275",
        image: "/hair-dryer-brush.jpg",
        stock: 2,
        available: true,
    },
    {
        id: 8,
        name: "Space Rocket Poncho",
        description: "Para los pequeños astronautas. Poncho con capucha de diseño espacial, ideal para después del baño.",
        price: "Q125",
        image: "/rocket-poncho.jpg",
        stock: 6,
        available: true,
    },
]

async function fetchProductsFromSheets(): Promise<Product[]> {
    if (!SHEETS_URL) {
        console.log('No Google Sheets URL configured, using fallback products')
        return FALLBACK_PRODUCTS
    }

    try {
        const response = await fetch(SHEETS_URL, {
            next: { revalidate: 60 } // Cache for 60 seconds
        })

        if (!response.ok) {
            throw new Error('Failed to fetch from Google Sheets')
        }

        const csvText = await response.text()
        const lines = csvText.split('\n').filter(line => line.trim())

        // Skip header row
        const products: Product[] = lines.slice(1).map((line, index) => {
            const columns = line.split(',').map(col => col.trim().replace(/^"|"$/g, ''))
            const stock = parseInt(columns[5]) || 0

            return {
                id: parseInt(columns[0]) || index + 1,
                name: columns[1] || '',
                description: columns[2] || '',
                price: columns[3] || '',
                image: columns[4] || '/placeholder.jpg',
                stock: stock,
                available: stock > 0,
            }
        }).filter(p => p.name) // Filter out empty rows

        return products.length > 0 ? products : FALLBACK_PRODUCTS
    } catch (error) {
        console.error('Error fetching from Google Sheets:', error)
        return FALLBACK_PRODUCTS
    }
}

export async function GET() {
    const products = await fetchProductsFromSheets()
    return NextResponse.json(products)
}
