<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/tabs/home">
          <ion-icon :icon="homeOutline" />
          <ion-label>Beranda</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="cart" href="/tabs/cart">
          <ion-icon :icon="cartOutline" />
          <ion-label>Keranjang</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="checkout" href="/tabs/checkout">
          <ion-icon :icon="cardOutline" />
          <ion-label>Bayar</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="status" href="/tabs/status">
          <ion-icon :icon="clipboardOutline" />
          <ion-label>Status Order</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/vue'

import {
  homeOutline,
  gridOutline,
  cartOutline,
  cardOutline,
  clipboardOutline,
} from 'ionicons/icons'
</script>
