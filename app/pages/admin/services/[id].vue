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
  title: '', shortTitle: '', subtitle: '', slug: '', description: '',
  featuresText: '', icon: 'bi-gear-fill', image: '', link: '',
  order: 0, active: true, featured: false, accentColor: '#c1121f'
})

if (!isNew) {
  const { data } = await useAsyncData(`admin-service-${id}`, () =>
    $fetch<any>(`${apiBase}/services/${id}`)
  )
  if (data.value) {
    const featuresText = Array.isArray(data.value.features) ? data.value.features.join('\n') : (data.value.features ?? '')
    Object.assign(form, { ...data.value, featuresText })
  }
}

const save = async () => {
  if (!form.title) return
  saving.value = true
  try {
    const features = form.featuresText
      ? form.featuresText.split('\n').map((s: string) => s.trim()).filter(Boolean)
      : []
    const { featuresText: _ft, ...rest } = form
    const payload = { ...rest, features }
    if (isNew) {
      await authFetch('/services', { method: 'POST', body: payload })
    } else {
      await authFetch(`/services/${id}`, { method: 'PUT', body: payload })
    }
    navigateTo('/admin/services')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/services" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>{{ isNew ? 'Yeni Hizmet' : 'Hizmeti Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-card-body">
        <div class="row g-3">
          <div class="col-md-8">
            <label class="admin-form-label">Başlık *</label>
            <input v-model="form.title" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Kısa Başlık (Tab)</label>
            <input v-model="form.shortTitle" class="admin-input" placeholder="Hava Filtresi" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Alt Başlık</label>
            <input v-model="form.subtitle" class="admin-input" placeholder="Yüksek performanslı motor hava filtresi" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Slug</label>
            <input v-model="form.slug" class="admin-input" placeholder="oem-uretim" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Sistem İkonu</label>
            <AdminIconPicker v-model="form.icon" />
          </div>
          <div class="col-md-2">
            <label class="admin-form-label">Hover Rengi</label>
            <div style="display:flex;align-items:center;gap:6px">
              <input type="color" v-model="form.accentColor" style="width:38px;height:38px;border:1px solid #d1d5db;border-radius:6px;padding:2px;cursor:pointer;flex-shrink:0" />
              <input v-model="form.accentColor" class="admin-input" style="flex:1" placeholder="#c1121f" />
            </div>
          </div>
          <div class="col-md-1">
            <label class="admin-form-label">Sıra</label>
            <input v-model.number="form.order" class="admin-input" type="number" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Açıklama</label>
            <textarea v-model="form.description" class="admin-textarea" rows="3"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Özellikler <span style="color:#94a3b8;font-weight:400">(her satıra bir madde)</span></label>
            <textarea v-model="form.featuresText" class="admin-textarea" rows="5" placeholder="Euro normlarına uygun tasarım&#10;Geniş araç uyum listesi&#10;OEM üretim seçeneği"></textarea>
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Link</label>
            <input v-model="form.link" class="admin-input" placeholder="/hizmetler#oem" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Resim URL</label>
            <input v-model="form.image" class="admin-input" placeholder="/service1.png" />
          </div>
          <div class="col-md-6">
            <label class="admin-toggle">
              <input type="checkbox" v-model="form.active" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Aktif</span>
            </label>
          </div>
          <div class="col-md-6">
            <label class="admin-toggle">
              <input type="checkbox" v-model="form.featured" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Öne Çıkan</span>
            </label>
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <NuxtLink to="/admin/services" class="btn-admin btn-admin-outline">İptal</NuxtLink>
        <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>

</template>

<style scoped></style>
