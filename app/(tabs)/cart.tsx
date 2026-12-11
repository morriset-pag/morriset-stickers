import EditCartItemModal from '@/components/ui/EditCartItemModal'
import { useCart } from '@/context/CartContext'
import { useStore } from '@/context/storeContext'
import { supabase } from '@/services/supabaseClient'
import { useEffect, useState } from 'react'
import { Alert, Button, FlatList, Platform, StyleSheet, Text, View } from 'react-native'


export default function CartScreen() {
  const { items, increaseQuantity, decreaseQuantity, removeProduct, updateProduct, clearCart, duplicateItem } = useCart()
  
  const { store } = useStore()

  const [selectedItem, setSelectedItem] = useState<any | null>(null)
  const [modalVisible, setModalVisible] = useState(false)

  useEffect(() => {
    if (selectedItem) {
      setModalVisible(true)
    }
  }, [selectedItem])

  const showMessage = (title: string, message: string) => {
    if (Platform.OS === 'web') {
        window.alert(`${title}\n\n${message}`)
    } else {
        Alert.alert(title, message)
    }
    }

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text>El carrito está vacío</Text>
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={item => item.cartItemId}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.nombre}</Text>
            <Text>Referencia: {item.ref}</Text>
            <Text>Precio: ${item.precio}</Text>
            <Text>Familia: {item.familia}</Text>
            <Text>Cantidad: {item.cantidad}</Text>

            <View style={styles.row}>
              <Button title="-" onPress={() => decreaseQuantity(item.cartItemId)} />
              <Button title="+" onPress={() => increaseQuantity(item.cartItemId)} />
              <Button title="Duplicar" onPress={() => duplicateItem(item.cartItemId)} />
              <Button title="Quitar" color="red" onPress={() => removeProduct(item.cartItemId)} />
              <Button title="Editar" onPress={() => setSelectedItem(item)} />
            </View>
          </View>
        )}
    />

    <View style={{ padding: 16 }}>
        <Button
            title="Enviar"
            onPress={async () => {
            try {
            if (items.length === 0) {
                showMessage('Aviso', 'El carrito está vacío')
                return
            }
            
            const enviarPedido = async (carrito:any) => {
              const { data, error } = await supabase
                .from('pedidos')
                .insert([
                  { 
                    detalle_producto: carrito, 
                    tienda_id: store?.id, 
                    procesado: false
                  },
                ])
            }

            await enviarPedido(items)

            showMessage('Éxito', 'Carrito enviado correctamente')
            } catch (err) {
            console.log(err)
            showMessage('Error', 'No se pudo enviar el carrito')
            }
        }}
    />

    <View style={{ height: 8 }} />
        <Button
            title="Terminar"
            color="red"
            onPress={() => {
            clearCart()
            Alert.alert('Listo', 'Carrito finalizado')
            }}
        />
    </View>

      {}
      {selectedItem && (
        <EditCartItemModal
            visible={modalVisible}
            item={selectedItem}
            onClose={() => {
            setModalVisible(false)
            setSelectedItem(null)
            }}
            onSave={(updates: any) => {
            updateProduct(selectedItem.cartItemId, updates)
            setModalVisible(false)
            setSelectedItem(null)
            }}
        />
        )}

    </View>
  )
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 8,
    borderRadius: 8,
    elevation: 3
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8
  }
})
