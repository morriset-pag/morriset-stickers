import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useContext, useEffect, useState } from 'react'

type Store = {
  id: string
  name: string
}

type StoreContextType = {
  store: Store | null
  setStore: (store: Store) => void
}

const StoreContext = createContext<StoreContextType>({} as StoreContextType)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store, setStoreState] = useState<Store | null>(null)

  const setStore = async (selected: Store) => {
    setStoreState(selected)
    await AsyncStorage.setItem('selected_store', JSON.stringify(selected))
  }

  useEffect(() => {
    const loadStore = async () => {
      const saved = await AsyncStorage.getItem('selected_store')
      if (saved) {
        setStoreState(JSON.parse(saved))
      }
    }
    loadStore()
  }, [])

  return (
    <StoreContext.Provider value={{ store, setStore }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}