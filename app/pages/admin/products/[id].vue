<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string
const isNew = id === 'yeni'
const saving = ref(false)

const form = reactive({
  title: '', productCode: '', description: '', category: '', brand: '',
  oemNumbers: '', mannCode: '', mahleCode: '', boschCode: '', ufiCode: '',
  image: '', order: 0, active: true
})

if (!isNew) {
  const { data } = await useAsyncData(`admin-product-${id}`, () =>
    $fetch<any>(`${apiBase}/products/${id}`)
  )
  if (data.value) Object.assign(form, data.value)
}

const save = async () => {
  if (!form.title || !form.productCode) return
  saving.value = true
  try {
    if (isNew) {
      await authFetch('/products', { method: 'POST', body: form })
    } else {
      await authFetch(`/products/${id}`, { method: 'PUT', body: form })
    }
    navigateTo('/admin/products')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/products" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>{{ isNew ? 'Yeni Ürün' : 'Ürünü Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-card-body">
        <div class="row g-3">
          <div class="col-md-8">
            <label class="admin-form-label">Başlık *</label>
            <input v-model="form.title" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Ürün Kodu *</label>
            <input v-model="form.productCode" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Kategori</label>
            <input v-model="form.category" class="admin-input" placeholder="Hava Filtresi" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Marka</label>
            <input v-model="form.brand" class="admin-input" placeholder="RAMSCAR" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Sıra</label>
            <input v-model.number="form.order" class="admin-input" type="number" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Açıklama</label>
            <textarea v-model="form.description" class="admin-textarea" rows="3"></textarea>
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">OEM Numaraları</label>
            <input v-model="form.oemNumbers" class="admin-input" placeholder="OEM1, OEM2" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Mann Kodu</label>
            <input v-model="form.mannCode" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Mahle Kodu</label>
            <input v-model="form.mahleCode" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Bosch Kodu</label>
            <input v-model="form.boschCode" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">UFI Kodu</label>
            <input v-model="form.ufiCode" class="admin-input" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Resim URL</label>
            <input v-model="form.image" class="admin-input" placeholder="/products/urun.png" />
          </div>
          <div class="col-12">
            <label class="admin-toggle">
              <input type="checkbox" v-model="form.active" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Aktif</span>
            </label>
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <NuxtLink to="/admin/products" class="btn-admin btn-admin-outline">İptal</NuxtLink>
        <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
