import { useCart } from '@/context/CartContext'
import { Pressable, StyleSheet, Text, View } from 'react-native'

export default function ProductCard({ product }: any) {
  const { toggleProduct, isInCart } = useCart()
  const selected = isInCart(product.ref)

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{product.nombre}</Text>
      <Text>${product.precio}</Text>
      <Text>{'Ref: ' + product.ref}</Text>
      <Text>{product.familia}</Text>

      <Pressable
        style={[
          styles.button,
          selected ? styles.buttonSelected : styles.buttonDefault
        ]}
        onPress={() => toggleProduct(product)}
      >
        <Text
          style={[
            styles.buttonText,
            selected && styles.buttonTextSelected
          ]}
        >
          {selected ? 'Quitar del carrito' : 'Añadir al carrito'}
        </Text>
      </Pressable>
    </View>
  )
}
const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 3
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },

  button: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center'
  },
  buttonDefault: {
    backgroundColor: '#2e7dff'
  },
  buttonSelected: {
    backgroundColor: '#d32f2f'
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  buttonTextSelected: {
    color: '#fff'
  }
})
