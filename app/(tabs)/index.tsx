import { useMemo, useState } from 'react'
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native'

import ProductCard from '@/components/ui/ProductCard'
import { useProducts } from '@/context/ProductsContext'

type Filters = {
  ref: string
  familia: string
  precio: string
}

export default function ProductsScreen() {
  const products = useProducts()

  // búsqueda por nombre (barra superior)
  const [search, setSearch] = useState('')

  // filtros avanzados
  const [filters, setFilters] = useState<Filters>({
    ref: '',
    familia: '',
    precio: ''
  })

  const [filtersVisible, setFiltersVisible] = useState(false)

  // productos filtrados
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // BÚSQUEDA POR NOMBRE
      if (
        search &&
        (!product.nombre || !product.nombre.toLowerCase().includes(search.toLowerCase()))
      ) {
        return false
      }

      // REF
      if (
        filters.ref &&
        (!product.ref || !product.ref.toLowerCase().includes(filters.ref.toLowerCase()))
      ) {
        return false
      }

      // FAMILIA
      if (
        filters.familia &&
        (!product.familia || !product.familia.toLowerCase().includes(filters.familia.toLowerCase()))
      ) {
        return false
      }

      // PRECIO
      if (filters.precio) {
        const precioTexto = String(product.precio || '')
        if (!precioTexto.includes(filters.precio)) {
          return false
        }
      }

      return true
    })
  }, [products, search, filters])

  return (
    <View style={{ flex: 1 }}>
      {/* Barrra de búsqueda */}
      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre..."
          placeholderTextColor="#000000ff"
          value={search}
          onChangeText={setSearch}
        />

        <Pressable
          style={styles.filterButton}
          onPress={() => setFiltersVisible(true)}
        >
          <Text style={styles.filterText}>Filtros</Text>
        </Pressable>
      </View>

      {/* Lista de productoss*/}
      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.ref}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={{ padding: 10 }}
      />

      
      {/* Modal para los filtros*/}
      <Modal
        visible={filtersVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFiltersVisible(false)}
      >
        {/* OVERLAY → cerrar al tocar afuera */}
        <Pressable
          style={styles.overlay}
          onPress={() => setFiltersVisible(false)}
        >
          {/* MODAL → bloquea el toque */}
          <Pressable
            style={styles.modal}
            onPress={() => {}}
          >
            <Text style={styles.title}>Filtros</Text>

            <TextInput
              style={styles.input}
              placeholder="Referencia"
              placeholderTextColor="#000000ff"
              value={filters.ref}
              onChangeText={text =>
                setFilters(prev => ({ ...prev, ref: text }))
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Familia"
              placeholderTextColor="#000000ff"
              value={filters.familia}
              onChangeText={text =>
                setFilters(prev => ({ ...prev, familia: text }))
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Precio"
              placeholderTextColor="#000000ff"
              keyboardType="numeric"
              value={filters.precio}
              onChangeText={text =>
                setFilters(prev => ({ ...prev, precio: text }))
              }
            />

            <View style={styles.row}>
              <Pressable
                style={styles.clearButton}
                onPress={() =>
                  setFilters({ ref: '', familia: '', precio: '' })
                }
              >
                <Text>Limpiar</Text>
              </Pressable>

              <Pressable
                style={styles.applyButton}
                onPress={() => setFiltersVisible(false)}
              >
                <Text style={{ color: '#fff' }}>Aplicar</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

    </View>
  )
}

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    padding: 10,
    gap: 8
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#0a0a0aff',
    color: '#0a0a0aff',
    borderRadius: 6,
    padding: 8
  
  },
  filterButton: {
    backgroundColor: '#222',
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderRadius: 6
  },
  filterText: {
    color: '#e7dbdbff'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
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
    marginTop: 10
  },
  clearButton: {
    padding: 10
  },
  applyButton: {
    backgroundColor: '#222',
    padding: 10,
    borderRadius: 6
  }
})
