import { CartItem, useCart } from '@/context/CartContext'
import { Pressable, StyleSheet, Text, View } from 'react-native'

type Props = {
  item: {
    product: {
      ref: string
      nombre: string
      precio: number
      familia: string
    }
    cantidad: number
  }
}

export function CartItemCard({ item }: {item: CartItem}) {
  const { increaseQty, decreaseQty, removeFromCart, duplicateItem } = useCart() as any

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.ref}</Text>
      <Text style={styles.name}>{item.nombre}</Text>
      <Text style={styles.name}>{item.familia}</Text>
      <Text style={styles.price}>${item.precio}</Text>

      <View style={styles.qtyRow}>
        <Pressable
          style={styles.qtyButton}
          onPress={() => decreaseQty(item.cartItemId)}
        >
          <Text style={styles.qtyText}>−</Text>
        </Pressable>

        <Text style={styles.quantity}>{item.cantidad}</Text>

        <Pressable
          style={styles.qtyButton}
          onPress={() => increaseQty(item.cartItemId)}
        >
          <Text style={styles.qtyText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => duplicateItem(item.cartItemId)}
        style={{ marginRight: 12 }}
      >
        <Text style={{ color: 'blue' }}>Duplicar</Text>
      </Pressable>

      <Pressable
        style={styles.removeButton}
        onPress={() => removeFromCart(item.cartItemId)}
      >
        <Text style={styles.removeText}>Quitar</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    marginVertical: 4,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyButton: {
    backgroundColor: '#e5e7eb',
    padding: 8,
    borderRadius: 6,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: '600',
  },
  quantity: {
    marginHorizontal: 12,
    fontSize: 16,
  },
  removeButton: {
    marginTop: 12,
    backgroundColor: '#dc2626',
    paddingVertical: 8,
    borderRadius: 8,
  },
  removeText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
})
