<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Halaman Beranda</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>

      <div v-if="loading" class="ion-text-center ion-padding">
        <ion-spinner />
      </div>

      <ion-grid v-else>
        <ion-row>

          <ion-col
            v-for="product in products"
            :key="product.id"
            size="6"
            size-md="4"
            size-lg="3"
            class="product-col"
          >
            <ion-card @click="openModal(product)" class="product-card">

              <img
                :src="product.image_url"
                :alt="product.name"
                style="width: 100%; height: 200px; object-fit: cover;"
              />

              <ion-card-header>
                <ion-card-title>{{ product.name }}</ion-card-title>
              </ion-card-header>

              <ion-card-content class="product-card-content">
                <p>Rp {{ product.price.toLocaleString('id-ID') }}</p>
                <p>Stok: {{ product.stock }}</p>
              </ion-card-content>

            </ion-card>
          </ion-col>

        </ion-row>
      </ion-grid>

    </ion-content>

    <!-- Modal Quantity -->
    <ion-modal :is-open="showModal" @did-dismiss="closeModal" :initial-breakpoint="0.4" :breakpoints="[0, 0.4]">
      <ion-content class="ion-padding" v-if="selectedProduct">

        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
          <img
            :src="selectedProduct.image_url"
            style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;"
          />
          <div>
            <h3 style="margin: 0;">{{ selectedProduct.name }}</h3>
            <p style="margin: 0; color: gray;">Rp {{ selectedProduct.price.toLocaleString('id-ID') }}</p>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: center; gap: 24px; margin-bottom: 24px;">
          <ion-button fill="outline" @click="decrement">-</ion-button>
          <span style="font-size: 1.5rem; font-weight: bold;">{{ quantity }}</span>
          <ion-button fill="outline" @click="increment">+</ion-button>
        </div>

        <ion-button expand="block" @click="addToCart">
          Tambah ke Keranjang
        </ion-button>

      </ion-content>
    </ion-modal>

  </ion-page>
</template>

<script setup>
import { ref } from 'vue'
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonGrid, IonRow, IonCol,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButton, IonSpinner, IonModal,
  onIonViewWillEnter
} from '@ionic/vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()

const loading = ref(false)
const products = ref([])
const showModal = ref(false)
const selectedProduct = ref(null)
const quantity = ref(1)

const openModal = (product) => {
  selectedProduct.value = product
  quantity.value = 1
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const increment = () => {
  if (quantity.value < selectedProduct.value.stock) quantity.value++
}

const decrement = () => {
  if (quantity.value > 1) quantity.value--
}

const addToCart = () => {
  cartStore.addItem(selectedProduct.value, quantity.value)
  closeModal()
}

onIonViewWillEnter(async () => {
  loading.value = false
  products.value = [
    { id: 1, name: 'MORFLIC - BUT', price: 2000, stock: 12, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/goat.png' },
    { id: 2, name: 'MORFLIC - BLIND', price: 2000, stock: 5, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/blind.png' },
    { id: 3, name: 'MORFLIC - THIAZI', price: 2000, stock: 8, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/thiazi.png' },
    { id: 4, name: 'MORFLIC - BEAST', price: 2000, stock: 8, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/beast.png' },
    { id: 5, name: 'MORFLIC - DARKNESS', price: 2000, stock: 8, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/darkness.png' },
    { id: 6, name: 'MORFLIC - BRAND NAME', price: 2000, stock: 8, image_url: 'https://ksamfuckoumatteftqsk.supabase.co/storage/v1/object/public/products/brand_name.png' }
  ]
})
</script>
<style scoped>
ion-row {
  display: flex;
  flex-wrap: wrap;
}

.product-col {
  display: flex;
  align-items: stretch; /* tambahkan ini */
}

.product-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%; /* tambahkan ini, agar card mengisi penuh tinggi kolom */
  margin: 0;
}

.product-card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}
</style>