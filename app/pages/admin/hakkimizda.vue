<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { uploadImage, uploading, resolveImageUrl } = useImageUpload()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const saving = ref(false)
const pageData = ref<Record<string, any>>({ content: {} })

const loadPage = async () => {
  try {
    const res = await $fetch<any>(`${apiBase}/pages/slug/hakkimizda`)
    if (res) pageData.value = res
    if (!pageData.value.content) pageData.value.content = {}
  } catch {
    pageData.value = {
      slug: 'hakkimizda',
      title: 'Hakkımızda',
      content: { storyPoints: [], highlights: [], values: [], milestones: [], certificates: [] },
    }
  }
}

await loadPage()

const c = computed(() => pageData.value.content || {})

const save = async () => {
  saving.value = true
  try {
    if (pageData.value.id) {
      await authFetch(`/pages/${pageData.value.id}`, { method: 'PUT', body: pageData.value })
    } else {
      pageData.value.slug = 'hakkimizda'
      pageData.value.published = true
      await authFetch('/pages', { method: 'POST', body: pageData.value })
    }
    toast.success('Kaydedildi')
    await loadPage()
  } finally {
    saving.value = false
  }
}

const handleImageUpload = async (event: Event, field: string) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) {
    if (field.startsWith('content.')) {
      const key = field.replace('content.', '')
      pageData.value.content[key] = url
    } else {
      pageData.value[field] = url
    }
  }
}

const addArrayItem = (key: string, template: Record<string, any>) => {
  if (!pageData.value.content[key]) pageData.value.content[key] = []
  pageData.value.content[key].push({ ...template })
}

const removeArrayItem = (key: string, index: string | number) => {
  pageData.value.content[key]?.splice(index, 1)
}

const activeTab = ref('genel')
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1rem">
      <h3>Hakkımızda Sayfası</h3>
      <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
        <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
        <i v-else class="bi bi-check-lg"></i>Kaydet
      </button>
    </div>

    <div class="admin-tabs">
      <button v-for="tab in [
        { id: 'genel', label: 'Genel', icon: 'bi-file-text' },
        { id: 'hikaye', label: 'Hikaye', icon: 'bi-clock-history' },
        { id: 'degerler', label: 'Değerler', icon: 'bi-heart' },
        { id: 'kilometre', label: 'Kilometre Taşları', icon: 'bi-signpost-2' },
        { id: 'sertifika', label: 'Sertifikalar', icon: 'bi-award' },
      ]" :key="tab.id" class="admin-tab" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
        <i :class="`bi ${tab.icon}`"></i>{{ tab.label }}
      </button>
    </div>

    <div class="admin-card" style="padding:1.25rem">
      <div v-show="activeTab === 'genel'">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Sayfa Başlığı</label>
            <input v-model="pageData.title" class="admin-input" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Hero Başlık</label>
            <input v-model="pageData.heroTitle" class="admin-input" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Hero Alt Başlık</label>
            <input v-model="pageData.heroSubtitle" class="admin-input" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Açıklama</label>
            <textarea v-model="pageData.description" class="admin-textarea" rows="3"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Hero Görseli</label>
            <div class="image-upload-area">
              <img v-if="pageData.heroImage" :src="resolveImageUrl(pageData.heroImage)" class="upload-preview" />
              <input type="file" accept="image/*" class="admin-input" @change="handleImageUpload($event, 'heroImage')" />
            </div>
          </div>
          <div class="col-12">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem">
              <label class="admin-form-label" style="margin-bottom:0">Öne Çıkan Sayılar</label>
              <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addArrayItem('highlights', { value: '', label: '' })">
                <i class="bi bi-plus-lg"></i>Ekle
              </button>
            </div>
            <div v-for="(h, i) in (c.highlights || [])" :key="i" class="feature-row">
              <input v-model="h.value" class="admin-input" placeholder="500+" style="width:120px" />
              <input v-model="h.label" class="admin-input" placeholder="Ürün Çeşidi" />
              <button class="btn-admin-icon danger" @click="removeArrayItem('highlights', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'hikaye'">
        <div style="display:flex;justify-content:flex-end;margin-bottom:0.5rem">
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addArrayItem('storyPoints', { icon: 'bi-star', title: '', text: '' })">
            <i class="bi bi-plus-lg"></i>Ekle
          </button>
        </div>
        <div v-for="(sp, i) in (c.storyPoints || [])" :key="i" class="array-item-card">
          <div class="row g-2">
            <div class="col-md-2">
              <label class="admin-form-label">İkon</label>
              <AdminIconPicker v-model="sp.icon" />
            </div>
            <div class="col-md-4">
              <label class="admin-form-label">Başlık</label>
              <input v-model="sp.title" class="admin-input" />
            </div>
            <div class="col-md-5">
              <label class="admin-form-label">Açıklama</label>
              <input v-model="sp.text" class="admin-input" />
            </div>
            <div class="col-md-1" style="display:flex;align-items:flex-end">
              <button class="btn-admin-icon danger" @click="removeArrayItem('storyPoints', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'degerler'">
        <div style="display:flex;justify-content:flex-end;margin-bottom:0.5rem">
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addArrayItem('values', { icon: 'bi-heart', title: '', text: '' })">
            <i class="bi bi-plus-lg"></i>Ekle
          </button>
        </div>
        <div v-for="(v, i) in (c.values || [])" :key="i" class="array-item-card">
          <div class="row g-2">
            <div class="col-md-2">
              <label class="admin-form-label">İkon</label>
              <AdminIconPicker v-model="v.icon" />
            </div>
            <div class="col-md-4">
              <label class="admin-form-label">Başlık</label>
              <input v-model="v.title" class="admin-input" />
            </div>
            <div class="col-md-5">
              <label class="admin-form-label">Açıklama</label>
              <input v-model="v.text" class="admin-input" />
            </div>
            <div class="col-md-1" style="display:flex;align-items:flex-end">
              <button class="btn-admin-icon danger" @click="removeArrayItem('values', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'kilometre'">
        <div style="display:flex;justify-content:flex-end;margin-bottom:0.5rem">
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addArrayItem('milestones', { year: '', title: '', description: '' })">
            <i class="bi bi-plus-lg"></i>Ekle
          </button>
        </div>
        <div v-for="(m, i) in (c.milestones || [])" :key="i" class="array-item-card">
          <div class="row g-2">
            <div class="col-md-2">
              <label class="admin-form-label">Yıl</label>
              <input v-model="m.year" class="admin-input" placeholder="2020" />
            </div>
            <div class="col-md-4">
              <label class="admin-form-label">Başlık</label>
              <input v-model="m.title" class="admin-input" />
            </div>
            <div class="col-md-5">
              <label class="admin-form-label">Açıklama</label>
              <input v-model="m.description" class="admin-input" />
            </div>
            <div class="col-md-1" style="display:flex;align-items:flex-end">
              <button class="btn-admin-icon danger" @click="removeArrayItem('milestones', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'sertifika'">
        <div style="display:flex;justify-content:flex-end;margin-bottom:0.5rem">
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addArrayItem('certificates', { name: '', description: '' })">
            <i class="bi bi-plus-lg"></i>Ekle
          </button>
        </div>
        <div v-for="(cert, i) in (c.certificates || [])" :key="i" class="array-item-card">
          <div class="row g-2">
            <div class="col-md-4">
              <label class="admin-form-label">Sertifika Adı</label>
              <input v-model="cert.name" class="admin-input" />
            </div>
            <div class="col-md-7">
              <label class="admin-form-label">Açıklama</label>
              <input v-model="cert.description" class="admin-input" />
            </div>
            <div class="col-md-1" style="display:flex;align-items:flex-end">
              <button class="btn-admin-icon danger" @click="removeArrayItem('certificates', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.feature-row { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem; }
.image-upload-area { display: flex; flex-direction: column; gap: 0.5rem; }
.upload-preview { max-height: 120px; border-radius: 8px; object-fit: cover; max-width: 240px; }
.array-item-card {
  border: 1px solid #f1f5f9;
  border-radius: 10px;
  padding: 0.85rem;
  margin-bottom: 0.5rem;
  background: #fafbfc;
}
</style>

<style scoped>
.admin-tabs { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.admin-tab { padding: 0.5rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0; background: #fff; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.15s; }
.admin-tab.active { background: #0f1117; color: #fff; border-color: #0f1117; }
.admin-card { background: #fff; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
.feature-row { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem; }
.image-upload-area { display: flex; flex-direction: column; gap: 0.5rem; }
.upload-preview { max-height: 120px; border-radius: 8px; object-fit: cover; max-width: 240px; }
</style>
