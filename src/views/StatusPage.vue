<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Status Order</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-list v-if="orderStore.orders.length > 0">
        <ion-card v-for="order in orderStore.orders" :key="order.order_id">
          <ion-card-header>
            <ion-card-subtitle>{{ order.order_id }}</ion-card-subtitle>
            <ion-card-title>Rp {{ order.total_amount.toLocaleString('id-ID') }}</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <!-- Items -->
            <ion-list lines="none">
              <ion-item v-for="item in order.items" :key="item.id">
                <ion-label>
                  <p>{{ item.name }} x{{ item.quantity }} — Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}</p>
                </ion-label>
              </ion-item>
            </ion-list>

            <!-- Info -->
            <ion-item lines="none">
              <ion-label>
                <p>Metode: {{ order.payment_method }}</p>
                <p>No. HP: {{ order.customer_phone }}</p>
                <p>Waktu: {{ new Date(order.created_at).toLocaleTimeString('id-ID') }}</p>
              </ion-label>
              <ion-badge slot="end" :color="statusColor(order.status)">
                {{ order.status }}
              </ion-badge>
            </ion-item>

            <!-- Tombol Order Siap Diambil -->
            <ion-button
              v-if="order.status === 'PAID'"
              expand="block"
              color="success"
              @click="orderSiap(order.order_id)"
            >
              Order Dapat Diambil
            </ion-button>

          </ion-card-content>
        </ion-card>
      </ion-list>

      <ion-text v-else color="medium">
        <p class="ion-text-center">Belum ada order.</p>
      </ion-text>

    </ion-content>

  </ion-page>
</template>

<script setup>
import { onMounted } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonCard, IonCardHeader,
  IonCardSubtitle, IonCardTitle, IonCardContent,
  IonBadge, IonButton, IonText
} from '@ionic/vue'
import { useOrderStore } from '@/stores/order'

const orderStore = useOrderStore()

const statusColor = (status) => {
  if (status === 'PAID') return 'success'
  if (status === 'PENDING') return 'warning'
  if (status === 'COMPLETED') return 'medium'
  return 'danger'
}

const orderSiap = async (orderId) => {
  await fetch('https://dimsum-project.vercel.app/api/xendit/ready', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId })
  })
}

onMounted(() => {
  orderStore.fetchOrders()
  orderStore.listenOrders()
})
</script>