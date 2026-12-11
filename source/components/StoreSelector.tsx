import { STORES } from '@/constants/stores'
import { useStore } from '@/context/storeContext'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'

export function StoreSelector() {
  const { store, setStore } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <View style={{ marginRight: 10 }}>
      <Pressable
        onPress={() => setOpen(!open)}
        style={{ flexDirection: 'row', alignItems: 'center' }}
      >
        <Text style={{ fontSize: 14, marginRight: 4 }}>
          {store?.name ?? 'Escoja una tienda'}
        </Text>
        <Ionicons name="chevron-down" size={16} />
      </Pressable>

      {open && (
        <View
          style={{
            position: 'absolute',
            top: 28,
            right: 0,
            backgroundColor: '#fff',
            borderRadius: 6,
            elevation: 4,
            zIndex: 1000
          }}
        >
          {STORES.map(s => (
            <Pressable
              key={s.id}
              onPress={() => {
                setStore(s)
                setOpen(false)
              }}
              style={{ padding: 10 }}
            >
              <Text>{s.name}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  )
}
