import { supabase } from './supabaseClient'

export async function fetchProducts() {

  let { data: productos, error } = await supabase
    .from('productos')
    .select('*')

  if (error) console.log('Error', error)

  return JSON.stringify(productos)
}



// const API_URL = process.env.EXPO_PUBLIC_API_URL

// if (!API_URL) {
//   console.warn('API_URL no definida')
// }


// export async function fetchProducts() {
//   console.log('API:', process.env.EXPO_PUBLIC_API_URL)

//   const response = await fetch(`${API_URL}/products`)

//   if (!response.ok) {
//     throw new Error('Error al obtener productos')
//   }

//   return response.json()
// }
