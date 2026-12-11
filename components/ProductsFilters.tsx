import { StyleSheet, TextInput, View } from 'react-native'

export default function ProductsFilters({ filters, onChange }: any) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Referencia"
        value={filters.ref}
        onChangeText={text => onChange({ ...filters, ref: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={filters.nombre}
        onChangeText={text => onChange({ ...filters, nombre: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Familia"
        value={filters.familia}
        onChangeText={text => onChange({ ...filters, familia: text })}
      />

      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.half]}
          placeholder="Precio min"
          keyboardType="numeric"
          value={filters.precioMin}
          onChangeText={text =>
            onChange({ ...filters, precioMin: text })
          }
        />

        <TextInput
          style={[styles.input, styles.half]}
          placeholder="Precio max"
          keyboardType="numeric"
          value={filters.precioMax}
          onChangeText={text =>
            onChange({ ...filters, precioMax: text })
          }
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  half: {
    width: '48%'
  }
})
