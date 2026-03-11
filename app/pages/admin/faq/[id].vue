<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string
const isNew = id === 'yeni'
const saving = ref(false)

const form = reactive({ question: '', answer: '', order: 0, published: true })

if (!isNew) {
  const { data } = await useAsyncData(`admin-faq-${id}`, () =>
    $fetch<any>(`${apiBase}/faq/${id}`)
  )
  if (data.value) Object.assign(form, data.value)
}

const save = async () => {
  if (!form.question || !form.answer) return
  saving.value = true
  try {
    if (isNew) {
      await authFetch('/faq', { method: 'POST', body: form })
    } else {
      await authFetch(`/faq/${id}`, { method: 'PUT', body: form })
    }
    navigateTo('/admin/faq')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/faq" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>{{ isNew ? 'Yeni Soru' : 'Soruyu Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-card-body">
        <div class="row g-3">
          <div class="col-md-8">
            <label class="admin-form-label">Soru *</label>
            <input v-model="form.question" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Sıra</label>
            <input v-model.number="form.order" class="admin-input" type="number" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Cevap *</label>
            <textarea v-model="form.answer" class="admin-textarea" rows="5"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-toggle">
              <input type="checkbox" v-model="form.published" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Yayında</span>
            </label>
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <NuxtLink to="/admin/faq" class="btn-admin btn-admin-outline">İptal</NuxtLink>
        <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
