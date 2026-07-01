import { defineStore } from 'pinia'
import { ref } from 'vue'
import supabase from '@/supabase'

interface Order {
  order_id: string
  status: string
  created_at: string
  [key: string]: any // sesuaikan/lengkapi field lain sesuai skema tabel 'orders' kamu
}

export const useOrderStore = defineStore('order', () => {
  const orders = ref<Order[]>([])
  const isListening = ref(false)

  // Load semua order dari Supabase
  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Fetch orders error:', error.message)
      return
    }

    orders.value = data
  }

  // Realtime listener
  const listenOrders = () => {
    if (isListening.value) return
    isListening.value = true

    supabase
      .channel('orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            orders.value.unshift(payload.new)
          } else if (payload.eventType === 'UPDATE') {
            const index = orders.value.findIndex(o => o.order_id === payload.new.order_id)
            if (index !== -1) orders.value[index] = payload.new
          }
        }
      )
      .subscribe()
  }

  const selesaikan = async (orderId: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: 'COMPLETED' })
      .eq('order_id', orderId)

    if (error) console.error('Selesaikan error:', error.message)
  }

  return { orders, fetchOrders, listenOrders, selesaikan }
})