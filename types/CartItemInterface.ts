import { Product } from './Product'

export interface CartItemInterface extends Product {
  cartItemId: string
}
