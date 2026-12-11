import { CartProvider } from '@/context/CartContext'
import { ProductsProvider } from '@/context/ProductsContext'
import { StoreProvider } from '@/context/storeContext'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <StoreProvider>
      <ProductsProvider>
        <CartProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </CartProvider>
      </ProductsProvider>
    </StoreProvider>
  )
}
