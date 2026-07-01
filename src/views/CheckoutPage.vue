<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Pembayaran</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <!-- Ringkasan Order -->
      <ion-list>
        <ion-item v-for="item in cartStore.items" :key="item.id">
          <ion-label>
            <h3>{{ item.name }}</h3>
            <p>{{ item.quantity }}x — Rp {{ item.price.toLocaleString('id-ID') }}</p>
          </ion-label>
          <ion-note slot="end">
            Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}
          </ion-note>
        </ion-item>

        <ion-item>
          <ion-label><strong>Total</strong></ion-label>
          <ion-note slot="end">
            <strong>Rp {{ cartStore.total.toLocaleString('id-ID') }}</strong>
          </ion-note>
        </ion-item>
      </ion-list>

      <!-- Input No HP -->
      <ion-item class="ion-margin-top">
        <ion-label position="stacked">No. HP Pemesan (WhatsApp)</ion-label>
        <ion-input
          v-model="customerPhone"
          type="tel"
          placeholder="08xxxxxxxxxx"
        />
      </ion-item>

      <!-- Pilih Metode Bayar -->
      <ion-list class="ion-margin-top">
        <ion-radio-group v-model="metodeBayar">
          <ion-item>
            <ion-radio slot="start" value="QRIS" />
            <ion-label>QRIS</ion-label>
          </ion-item>
          <ion-item>
            <ion-radio slot="start" value="CASH" />
            <ion-label>Cash</ion-label>
          </ion-item>
        </ion-radio-group>
      </ion-list>

      <!-- QR Code -->
      <div v-if="qrCodeUrl" class="ion-text-center ion-margin-top">
        <p>Scan QR berikut untuk membayar:</p>
        <img :src="qrCodeUrl" alt="QRIS" style="width: 250px; height: 250px;" />
        <p color="medium">Menunggu pembayaran...</p>
      </div>

      <!-- Tombol Bayar -->
      <ion-button
        expand="block"
        class="ion-margin-top"
        :disabled="!customerPhone || !metodeBayar || loading"
        @click="bayar"
      >
        <ion-spinner v-if="loading" />
        <span v-else>Bayar Sekarang</span>
      </ion-button>

    </ion-content>

  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonList, IonItem, IonLabel, IonNote,
  IonInput, IonRadioGroup, IonRadio,
  IonButton, IonSpinner
} from '@ionic/vue'
import { useCartStore } from '@/stores/cart'
import { useOrderStore } from '@/stores/order'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const customerPhone = ref('')
const metodeBayar = ref('')
const loading = ref(false)
const qrCodeUrl = ref('')

const bayar = async () => {
  loading.value = true

  const orderId = `ORDER-${Date.now()}`
  const items = cartStore.items.map(i => ({
    id: String(i.id),
    name: i.name,
    price: i.price,
    quantity: i.quantity
  }))

  try {
    if (metodeBayar.value === 'QRIS') {

      const response = await fetch('https://dimsum-project.vercel.app/api/xendit/qris', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          amount: cartStore.total,
          items,
          customerPhone: customerPhone.value
        })
      })

      const data = await response.json()

      const qrString = data.paymentMethod?.qrCode?.channelProperties?.qrString
      if (qrString) {
        qrCodeUrl.value = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrString)}`
      }

      await waitUntilPaid(orderId)

    } else {
      await fetch('https://dimsum-project.vercel.app/api/xendit/cash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          amount: cartStore.total,
          items,
          customerPhone: customerPhone.value
        })
      })
    }

    cartStore.items = []
    router.push('/tabs/status')

  } catch (error) {
    console.error('Pembayaran gagal:', error)
  } finally {
    loading.value = false
    qrCodeUrl.value = ''
  }
}

const waitUntilPaid = (orderId) => {
  return new Promise((resolve) => {
    const unwatch = setInterval(() => {
      const order = orderStore.orders.find(o => o.order_id === orderId)
      if (order?.status === 'PAID') {
        clearInterval(unwatch)
        resolve()
      }
    }, 1000)
  })
}
</script>