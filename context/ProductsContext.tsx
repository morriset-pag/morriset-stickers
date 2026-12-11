import { fetchProducts } from '@/services/productsService'
import { createContext, useContext, useEffect, useState } from 'react'

export type Product = {
  ref: string
  codbar: string
  nombre: string
  nuevo: string
  bodega: string
  precio: number
  precioSticker: string
  cantidad: number
  operacion: string
  operacionTalla: string
  operacionNombre: string
  operacionRef: string
  familia: string
  busqueda: string
}

const ProductsContext = createContext<Product[]>([])

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
      .then((data: string) => {
        const parsedProducts: Product[] = JSON.parse(data)
        setProducts(parsedProducts)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return null

  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  )
}

export const useProducts = () => useContext(ProductsContext)
