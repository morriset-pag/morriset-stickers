import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

export default function ProductsSearchBar({
  value,
  onChange,
  onOpenFilters
}: any) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar por nombre..."
        value={value}
        onChangeText={onChange}
      />

      <Pressable style={styles.button} onPress={onOpenFilters}>
        <Text style={styles.buttonText}>Filtros</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    gap: 8
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8
  },
  button: {
    backgroundColor: '#222',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 6
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600'
  }
})
