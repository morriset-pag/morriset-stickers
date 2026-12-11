import { CartItemInterface } from '@/types/CartItemInterface'
import { Product } from '@/types/Product'
import { createContext, useContext, useState } from 'react'

export type CartItem = CartItemInterface

type CartContextType = {
  items: CartItem[]
  addProduct: (product: Product) => void
  removeProduct: (cartItemID: string) => void
  duplicateItem: (cartItemId: string) => void
  toggleProduct: (product: Product) => void
  increaseQuantity: (cartItemID: string) => void
  decreaseQuantity: (cartItemID: string) => void
  updateProduct: (cartItemID: string, updates: Partial<CartItem>) => void
  isInCart: (ref: string) => boolean
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function calcularPrecioSticker(precio: number): string {
  return `*${(precio / 1000).toFixed(1).replace('.', ',')}`
}

function calcularBusqueda(): string {
  const fechaActual = new Date()
  const dia = fechaActual.getDate()
  const mes = fechaActual.getMonth() + 1
  const anio = fechaActual.getFullYear()

  const dd = dia < 10 ? '0' + dia : dia;
  const mm = mes < 10 ? '0' + mes : mes;
  return `${dd}/${mm}/${anio}`
}

function calcularFamilia(ref: string): string {
  return `Familia:${ref.slice(0, 1)}`
}

function calcularTalla(nombreCompleto: string): string {

  const patronTalla = /TALLA\s*:?\s*([A-Z0-9]+(?:\s*[-/]\s*[A-Z0-9]+)?)/i;
  
  const match = nombreCompleto.match(patronTalla);
  
  if (match && match[1]) {
    return match[1].trim();
  }
  
  const patronTCorta = /\bT\s+([A-Z0-9]+(?:\s*[-/]\s*[A-Z0-9]+)?)\b/i;
  const matchCorta = nombreCompleto.match(patronTCorta);
  
  if (matchCorta && matchCorta[1]) {
    return matchCorta[1].trim();
  }
  
  return "";
}

function calcularNombre(nombreCompleto: string): string {
  const patronTalla = /\s+TALLA\s*:?\s*[A-Z0-9]+(?:\s*[-/]\s*[A-Z0-9]+)?.*$/i;
  
  let nombreLimpio = nombreCompleto.replace(patronTalla, "");
  
  if (nombreLimpio === nombreCompleto) {
    const patronTCorta = /\s+T\s+[A-Z0-9]+(?:\s*[-/]\s*[A-Z0-9]+)?.*$/i;
    nombreLimpio = nombreCompleto.replace(patronTCorta, "");
  }
  
  return nombreLimpio.trim();
}

function calcularRef(refCompleta: string): string {
  return `REF: ${refCompleta}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const isInCart = (ref: string) =>
    items.some(item => item.ref === ref)

  const addProduct = (product: Product) => {
    setItems(prev => {
      if (isInCart(product.ref)) return prev

      return [
        ...prev,
        {
          ...product,
          cartItemId: crypto.randomUUID(),  
          cantidad: 1,
          precioSticker: calcularPrecioSticker(product.precio), 
          busqueda: calcularBusqueda()
        }
      ]
    })
  }

  const removeProduct = (cartItemID: string) => {
    setItems(prev => prev.filter(item => item.cartItemId !== cartItemID))
  }

  const removefromToggle = (ref: string) => {
    setItems(prev => prev.filter(item => item.ref !== ref))
  }

  const toggleProduct = (product: Product) => {
    isInCart(product.ref)
      ? removefromToggle(product.ref)
      : addProduct(product)
  }

  const duplicateItem = (cartItemId: string) => {
    setItems(prev => {
      const original = prev.find(i => i.cartItemId === cartItemId)
      if (!original) return prev

      return [
        ...prev,
        {
          ...original,
          cartItemId: crypto.randomUUID()
        }
      ]
    })
  }

  const increaseQuantity = (cartItemID: string) => {
    setItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemID && item.cantidad < 5000
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (cartItemID: string) => {
    setItems(prev =>
      prev.map(item =>
        item.cartItemId === cartItemID && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
    )
  }

  const updateProduct = (
    productId: string,
    updates: Partial<CartItem>
  ) => {
    setItems(prev =>
      prev.map(item => {
        if (item.cartItemId !== productId) return item

        const nuevoPrecio =
          updates.precio !== undefined ? updates.precio : item.precio

        const nuevaRef = 
          updates.ref !== undefined ? updates.ref : item.ref

        const nuevoNombre =
          updates.nombre !== undefined ? updates.nombre : item.nombre

        return {
          ...item,
          ...updates,
          precio: nuevoPrecio,
          precioSticker: calcularPrecioSticker(nuevoPrecio),
          familia: calcularFamilia(nuevaRef),
          operacionTalla: calcularTalla(nuevoNombre),
          operacionNombre: calcularNombre(nuevoNombre),
          operacionRef: calcularRef(nuevaRef)
        }
      })
    )
  }


  const clearCart = () => setItems([])

  return (
    <CartContext.Provider
      value={{
        items,
        addProduct,
        removeProduct,
        duplicateItem,
        toggleProduct,
        increaseQuantity,
        decreaseQuantity,
        updateProduct,
        isInCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
