import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native'

export default function ProductsFiltersModal({
  visible,
  filters,
  onChange,
  onClose,
  onClear
}: any) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>

        <Pressable style={styles.modal} onPress={() => {}}>
          <Text style={styles.title}>Filtros</Text>

          <TextInput
            style={styles.input}
            placeholder="Referencia"
            value={filters.ref}
            onChangeText={text => onChange({ ...filters, ref: text })}
          />

          <TextInput
            style={styles.input}
            placeholder="Familia"
            value={filters.familia}
            onChangeText={text => onChange({ ...filters, familia: text })}
          />

          <TextInput
            style={styles.input}
            placeholder="Precio"
            keyboardType="numeric"
            value={filters.precio}
            onChangeText={text => onChange({ ...filters, precio: text })}
          />

          <View style={styles.row}>
            <Pressable onPress={onClear}>
              <Text style={styles.clear}>Limpiar</Text>
            </Pressable>

            <Pressable onPress={onClose}>
              <Text style={styles.apply}>Aplicar</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modal: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12
  },
  clear: {
    color: '#999'
  },
  apply: {
    fontWeight: 'bold'
  }
})