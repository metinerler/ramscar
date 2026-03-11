<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string
const catId = (route.query.catId as string) || ''
const isNew = id === 'yeni'
const saving = ref(false)
const activeTab = ref('basic')

const sectionFields = [
  { key: 'overview', label: 'Genel Bakış', hint: '… nedir?' },
  { key: 'input', label: 'Gerekli Bilgiler', hint: '… için ne hazırlamalıyım?' },
  { key: 'process', label: 'Süreç', hint: '… nasıl ilerler?' },
  { key: 'timeline', label: 'Süre', hint: '… ne kadar sürer?' },
  { key: 'revision', label: 'Güncelleme', hint: '… güncellenebilir mi?' },
  { key: 'documents', label: 'Belgeler', hint: 'Hangi belge/kod gerekir?' },
  { key: 'followup', label: 'Takip', hint: 'Durumu nasıl takip ederim?' },
  { key: 'issues', label: 'Sık Sorunlar', hint: 'En sık hangi durumlar?' },
  { key: 'scope', label: 'Kapsam', hint: 'Detaylı inceleme durumları' },
  { key: 'owner', label: 'Sorumlu Ekip', hint: 'Hangi ekip?' },
]

const form = reactive<Record<string, any>>({
  title: '', description: '', tags: '', order: 0, active: true, categoryId: catId,
  overview: '', input: '', process: '', timeline: '', revision: '',
  documents: '', followup: '', issues: '', scope: '', owner: '',
})

if (!isNew) {
  const { data } = await useAsyncData(`admin-help-sec-${id}`, () =>
    $fetch<any>(`${apiBase}/help/sections/${id}`)
  )
  if (data.value) {
    Object.assign(form, {
      ...data.value,
      tags: Array.isArray(data.value.tags) ? data.value.tags.join(', ') : (data.value.tags || '')
    })
  }
}

const save = async () => {
  if (!form.title || !form.categoryId) return
  saving.value = true
  try {
    const payload = {
      ...form,
      tags: typeof form.tags === 'string' ? form.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : form.tags,
    }
    const { createdAt, updatedAt, category, ...clean } = payload as any
    if (isNew) {
      await authFetch('/help/sections', { method: 'POST', body: clean })
    } else {
      await authFetch(`/help/sections/${id}`, { method: 'PUT', body: clean })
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
      <h2>{{ isNew ? 'Yeni Bölüm' : 'Bölüm Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-tabs" style="padding:0.75rem 1.25rem 0;margin-bottom:0">
        <button :class="['admin-tab', { active: activeTab === 'basic' }]" @click="activeTab = 'basic'">
          <i class="bi bi-info-circle"></i> Temel Bilgiler
        </button>
        <button :class="['admin-tab', { active: activeTab === 'content' }]" @click="activeTab = 'content'">
          <i class="bi bi-file-earmark-text"></i> SSS İçerikleri
        </button>
      </div>

      <div class="admin-card-body">
        <div v-if="activeTab === 'basic'" class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Başlık *</label>
            <input v-model="form.title" class="admin-input" placeholder="Bölüm başlığı" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Sıra</label>
            <input v-model.number="form.order" class="admin-input" type="number" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Durum</label>
            <label class="admin-toggle" style="margin-top:0.35rem">
              <input type="checkbox" v-model="form.active" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Aktif</span>
            </label>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Kısa Açıklama</label>
            <input v-model="form.description" class="admin-input" placeholder="Bölümü kısaca tanımlayın..." />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Etiketler <span style="color:#94a3b8;font-weight:400">(virgülle ayırın)</span></label>
            <input v-model="form.tags" class="admin-input" placeholder="sss, genel, filtre" />
          </div>
        </div>

        <div v-if="activeTab === 'content'">
          <p style="font-size:0.82rem;color:#64748b;margin-bottom:1rem">
            Her alan bir SSS sorusu oluşturur. Dolu alanlar otomatik olarak yardım sayfasında gösterilir.
          </p>
          <div class="row g-3">
            <div v-for="field in sectionFields" :key="field.key" class="col-md-6">
              <label class="admin-form-label">
                {{ field.label }}
                <span style="color:#94a3b8;font-weight:400;font-size:0.72rem"> ({{ field.hint }})</span>
              </label>
              <textarea v-model="form[field.key]" class="admin-textarea" rows="3" :placeholder="field.hint"></textarea>
            </div>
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
