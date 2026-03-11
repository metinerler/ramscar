<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string
const isNew = id === 'yeni'
const saving = ref(false)

const form = reactive({ title: '', icon: 'bi-box-seam', description: '', order: 0, active: true })

if (!isNew) {
  const { data } = await useAsyncData(`admin-help-cat-${id}`, () =>
    $fetch<any>(`${apiBase}/help/categories/${id}`)
  )
  if (data.value) {
    const { sections, createdAt, updatedAt, ...rest } = data.value
    Object.assign(form, rest)
  }
}

const save = async () => {
  if (!form.title) return
  saving.value = true
  try {
    if (isNew) {
      await authFetch('/help/categories', { method: 'POST', body: form })
    } else {
      await authFetch(`/help/categories/${id}`, { method: 'PUT', body: form })
    }
    navigateTo('/admin/help')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/help" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>{{ isNew ? 'Yeni Kategori' : 'Kategori Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-card-body">
        <div class="row g-3">
          <div class="col-12">
            <label class="admin-form-label">İkon</label>
            <AdminIconPicker v-model="form.icon" />
          </div>
          <div class="col-md-8">
            <label class="admin-form-label">Başlık *</label>
            <input v-model="form.title" class="admin-input" placeholder="Kategori başlığı" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Sıra</label>
            <input v-model.number="form.order" class="admin-input" type="number" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Açıklama</label>
            <textarea v-model="form.description" class="admin-textarea" rows="3" placeholder="Kategori açıklaması..."></textarea>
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
        <NuxtLink to="/admin/help" class="btn-admin btn-admin-outline">İptal</NuxtLink>
        <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
