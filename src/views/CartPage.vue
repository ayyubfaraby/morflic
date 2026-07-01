<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Keranjang</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>

      <div v-if="cartStore.items.length === 0" class="ion-text-center ion-padding">
        <p>Keranjang kosong</p>
      </div>

      <ion-list v-else>
        <ion-item v-for="item in cartStore.items" :key="item.id">

          <img
            :src="item.image_url"
            slot="start"
            style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;"
          />

          <ion-label>
            <h3>{{ item.name }}</h3>
            <p>Rp {{ item.price.toLocaleString('id-ID') }}</p>
          </ion-label>

          <div slot="end" style="display: flex; align-items: center; gap: 8px;">
            <ion-button fill="outline" size="small" @click="cartStore.updateQuantity(item.id, item.quantity - 1)">-</ion-button>
            <span>{{ item.quantity }}</span>
            <ion-button fill="outline" size="small" @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</ion-button>
          </div>

        </ion-item>
      </ion-list>

    </ion-content>

    <ion-footer v-if="cartStore.items.length > 0">
      <ion-toolbar>
        <ion-title>Total: Rp {{ cartStore.total.toLocaleString('id-ID') }}</ion-title>
          <ion-button slot="end" @click="router.push('/tabs/checkout')">Bayar</ion-button>
      </ion-toolbar>
    </ion-footer>

  </ion-page>
</template>

<script setup>
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonList, IonItem, IonLabel,
  IonButton, IonFooter
} from '@ionic/vue'
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const router = useRouter()
const cartStore = useCartStore()
</script>