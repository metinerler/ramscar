<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { uploadImage, resolveImageUrl } = useImageUpload()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const saving = ref(false)
const savingServices = ref(false)
const savingBlogs = ref(false)
const activeTab = ref('hero')
const settings = ref<Record<string, any>>({})
const featuredServices = ref<any[]>([])
const allBlogs = ref<any[]>([])

const defaultTabs = [
  { id: 'hero', label: 'Hero Bölümü', icon: 'bi-image' },
  { id: 'services', label: 'Hizmetler', icon: 'bi-grid' },
  { id: 'expertise', label: 'Uzmanlık', icon: 'bi-award' },
  { id: 'blog', label: 'Blog', icon: 'bi-newspaper' },
]

const tabs = ref(defaultTabs.map(t => ({ ...t })))

const loadSettings = async () => {
  try {
    settings.value = await $fetch<Record<string, any>>(`${apiBase}/settings`)
    if (Array.isArray(settings.value.sectionOrder) && settings.value.sectionOrder.length) {
      tabs.value = settings.value.sectionOrder
        .map((id: string) => defaultTabs.find(t => t.id === id))
        .filter(Boolean)
    }
  } catch { /* ignore */ }
}

const loadFeaturedServices = async () => {
  try {
    const res = await $fetch<any[]>(`${apiBase}/services`)
    const all = Array.isArray(res) ? res : []
    featuredServices.value = all.filter((s: any) => s.featured).sort((a: any, b: any) => a.order - b.order)
  } catch { /* ignore */ }
}

const loadBlogs = async () => {
  try {
    const res = await $fetch<any[]>(`${apiBase}/blog`)
    allBlogs.value = Array.isArray(res) ? res : []
  } catch { /* ignore */ }
}

await Promise.all([loadSettings(), loadFeaturedServices(), loadBlogs()])

const save = async () => {
  saving.value = true
  try {
    settings.value.sectionOrder = tabs.value.map(t => t.id)
    await authFetch('/settings', { method: 'PUT', body: settings.value })
    toast.success('Kaydedildi')
  } finally {
    saving.value = false
  }
}

const saveServices = async () => {
  savingServices.value = true
  try {
    await Promise.all(
      featuredServices.value.map((s: any) =>
        authFetch(`/services/${s.id}`, { method: 'PUT', body: s })
      )
    )
    toast.success('Hizmetler kaydedildi')
  } finally {
    savingServices.value = false
  }
}

const saveBlogs = async () => {
  savingBlogs.value = true
  try {
    await Promise.all(
      allBlogs.value.map((b: any) =>
        authFetch(`/blog/${b.id}`, { method: 'PUT', body: b })
      )
    )
    toast.success('Blog ayarları kaydedildi')
  } finally {
    savingBlogs.value = false
  }
}

const handleImageUpload = async (event: Event, field: string) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) settings.value[field] = url
}

const addFeature = (field: string) => {
  if (!settings.value[field]) settings.value[field] = []
  settings.value[field].push({ icon: 'bi-star', title: '', subtitle: '' })
}

const removeFeature = (field: string, index: string | number) => {
  settings.value[field]?.splice(index, 1)
}

// Drag & drop tab sıralama
const draggedTabId = ref<string | null>(null)
const dragOverTabId = ref<string | null>(null)

const onTabDragStart = (e: DragEvent, id: string) => {
  draggedTabId.value = id
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

const onTabDragOver = (e: DragEvent, id: string) => {
  e.preventDefault()
  dragOverTabId.value = id
}

const onTabDrop = (e: DragEvent, targetId: string) => {
  e.preventDefault()
  if (!draggedTabId.value || draggedTabId.value === targetId) {
    draggedTabId.value = null
    dragOverTabId.value = null
    return
  }
  const fromIdx = tabs.value.findIndex(t => t.id === draggedTabId.value)
  const toIdx = tabs.value.findIndex(t => t.id === targetId)
  const item = tabs.value.splice(fromIdx, 1)[0]
  tabs.value.splice(toIdx, 0, item)
  draggedTabId.value = null
  dragOverTabId.value = null
}

const onTabDragEnd = () => {
  draggedTabId.value = null
  dragOverTabId.value = null
}
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1rem">
      <h3>Anasayfa Yönetimi</h3>
      <div style="display:flex;align-items:center;gap:8px">
        <small style="color:#94a3b8;font-size:0.78rem"><i class="bi bi-grip-horizontal"></i> Sekmeleri sürükleyerek sıralayın</small>
        <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
          <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
          <i v-else class="bi bi-check-lg"></i>Kaydet
        </button>
      </div>
    </div>

    <div class="admin-tabs draggable-tabs">
      <div
        v-for="tab in tabs"
        :key="tab.id"
        class="admin-tab"
        :class="{ active: activeTab === tab.id, 'drag-over': dragOverTabId === tab.id, dragging: draggedTabId === tab.id }"
        draggable="true"
        @click="activeTab = tab.id"
        @dragstart="onTabDragStart($event, tab.id)"
        @dragover="onTabDragOver($event, tab.id)"
        @drop="onTabDrop($event, tab.id)"
        @dragend="onTabDragEnd"
      >
        <i class="bi bi-grip-vertical drag-handle"></i>
        <i :class="`bi ${tab.icon}`"></i>{{ tab.label }}
      </div>
    </div>

    <div class="admin-card" style="padding:1.25rem">
      <div v-show="activeTab === 'hero'">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Başlık (İnce)</label>
            <input v-model="settings.heroTitleLight" class="admin-input" placeholder="Otomotiv Filtre Üretiminde" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Başlık (Kalın)</label>
            <input v-model="settings.heroTitleBold" class="admin-input" placeholder="Güvenilir Tedarikçi" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Alt Başlık</label>
            <textarea v-model="settings.heroSubtitle" class="admin-textarea" rows="3"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Arka Plan Görseli</label>
            <div class="image-upload-area">
              <img v-if="settings.heroImage" :src="resolveImageUrl(settings.heroImage)" class="upload-preview" />
              <div class="upload-controls">
                <input type="file" accept="image/*" class="admin-input" @change="handleImageUpload($event, 'heroImage')" />
                <small style="color:#94a3b8;font-size:0.75rem">veya URL: <input v-model="settings.heroImage" class="admin-input" style="margin-top:4px" /></small>
              </div>
            </div>
          </div>

          <div class="col-12">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem">
              <label class="admin-form-label" style="margin-bottom:0">Özellik Kartları (Alt Kısım)</label>
              <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addFeature('heroFeatures')">
                <i class="bi bi-plus-lg"></i>Ekle
              </button>
            </div>
            <div v-for="(f, i) in (settings.heroFeatures || [])" :key="i" class="feature-row">
              <AdminIconPicker v-model="f.icon" />
              <input v-model="f.title" class="admin-input" placeholder="Başlık" />
              <input v-model="f.subtitle" class="admin-input" placeholder="Alt başlık" />
              <button class="btn-admin-icon danger" @click="removeFeature('heroFeatures', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'services'">
        <div class="admin-card" style="padding:1.25rem;margin-bottom:1rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Bölüm Başlığı</h6>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="admin-form-label">Etiket</label>
              <input v-model="settings.servicesLabel" class="admin-input" placeholder="◆ ramscar" />
            </div>
            <div class="col-md-8">
              <label class="admin-form-label">Başlık</label>
              <input v-model="settings.servicesTitle" class="admin-input" placeholder="Üretim ve Çözüm Alanlarımız" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Açıklama</label>
              <textarea v-model="settings.servicesDescription" class="admin-textarea" rows="3"></textarea>
            </div>
            <div class="col-12">
              <label class="admin-form-label">Bölüm Görseli</label>
              <div class="image-upload-area">
                <img v-if="settings.servicesImage" :src="resolveImageUrl(settings.servicesImage)" class="upload-preview" />
                <input type="file" accept="image/*" class="admin-input" @change="handleImageUpload($event, 'servicesImage')" />
                <small style="color:#94a3b8;font-size:0.75rem">veya URL: <input v-model="settings.servicesImage" class="admin-input" style="margin-top:4px" /></small>
              </div>
            </div>
          </div>
        </div>

        <div class="admin-card" style="padding:1.25rem">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
            <h6 style="font-weight:600;font-size:0.88rem;margin:0">Öne Çıkan Hizmet Kartları</h6>
            <div style="display:flex;gap:0.5rem;align-items:center">
              <NuxtLink to="/admin/services" class="btn-admin btn-admin-outline btn-admin-sm">
                <i class="bi bi-list-ul"></i> Tümünü Yönet
              </NuxtLink>
              <button class="btn-admin btn-admin-primary btn-admin-sm" :disabled="savingServices" @click="saveServices">
                <span v-if="savingServices" class="admin-spinner" style="width:12px;height:12px"></span>
                <template v-else><i class="bi bi-check-lg"></i> Hizmetleri Kaydet</template>
              </button>
            </div>
          </div>

          <div v-if="!featuredServices.length" style="color:#94a3b8;font-size:0.88rem;padding:1rem 0">
            Öne çıkan hizmet yok. <NuxtLink to="/admin/services" style="color:#3b82f6">Hizmetler</NuxtLink> sayfasından "Öne Çıkan" işaretleyin.
          </div>

          <div v-for="(s, i) in featuredServices" :key="s.id" class="service-edit-card">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:0.75rem">
              <div class="service-preview-icon" :style="{ background: s.accentColor || '#c1121f' }">
                <i :class="`bi ${s.icon || 'bi-gear'}`"></i>
              </div>
              <span style="font-weight:600;font-size:0.9rem">{{ s.title || 'Hizmet ' + (i+1) }}</span>
            </div>
            <div class="row g-2">
              <div class="col-md-5">
                <label class="admin-form-label">Başlık</label>
                <input v-model="s.title" class="admin-input" />
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">İkon</label>
                <AdminIconPicker v-model="s.icon" />
              </div>
              <div class="col-md-2">
                <label class="admin-form-label">Hover Rengi</label>
                <div class="color-picker-row">
                  <input type="color" v-model="s.accentColor" class="color-input" />
                  <input v-model="s.accentColor" class="admin-input" style="flex:1" placeholder="#c1121f" />
                </div>
              </div>
              <div class="col-md-2">
                <label class="admin-form-label">Sıra</label>
                <input v-model.number="s.order" type="number" class="admin-input" />
              </div>
              <div class="col-12">
                <label class="admin-form-label">Açıklama</label>
                <textarea v-model="s.description" class="admin-textarea" rows="2"></textarea>
              </div>
              <div class="col-md-6">
                <label class="admin-form-label">Link</label>
                <input v-model="s.link" class="admin-input" placeholder="/hizmetler#oem" />
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">Kısa Başlık</label>
                <input v-model="s.shortTitle" class="admin-input" />
              </div>
              <div class="col-md-3" style="display:flex;align-items:flex-end">
                <label class="admin-toggle">
                  <input type="checkbox" v-model="s.active" />
                  <span class="admin-toggle-track"></span>
                  <span class="admin-toggle-label">Aktif</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'expertise'">
        <div class="row g-3">
          <div class="col-md-4">
            <label class="admin-form-label">Etiket</label>
            <input v-model="settings.expertiseLabel" class="admin-input" placeholder="◆ Neden Bizi Seçmelisiniz" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Başlık (İnce)</label>
            <input v-model="settings.expertiseTitleLight" class="admin-input" />
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Başlık (Koyu)</label>
            <input v-model="settings.expertiseTitleDark" class="admin-input" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Açıklama</label>
            <textarea v-model="settings.expertiseDescription" class="admin-textarea" rows="3"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Bölüm Görseli</label>
            <div class="image-upload-area">
              <img v-if="settings.expertiseImage" :src="resolveImageUrl(settings.expertiseImage)" class="upload-preview" />
              <input type="file" accept="image/*" class="admin-input" @change="handleImageUpload($event, 'expertiseImage')" />
              <small style="color:#94a3b8;font-size:0.75rem">veya URL: <input v-model="settings.expertiseImage" class="admin-input" style="margin-top:4px" /></small>
            </div>
          </div>
          <div class="col-12">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem">
              <label class="admin-form-label" style="margin-bottom:0">Özellik Kartları</label>
              <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addFeature('expertiseFeatures')">
                <i class="bi bi-plus-lg"></i>Ekle
              </button>
            </div>
            <div v-for="(f, i) in (settings.expertiseFeatures || [])" :key="i" class="feature-row">
              <AdminIconPicker v-model="f.icon" />
              <input v-model="f.title" class="admin-input" placeholder="Başlık" />
              <input v-model="f.subtitle" class="admin-input" placeholder="Alt başlık" />
              <button class="btn-admin-icon danger" @click="removeFeature('expertiseFeatures', i)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'blog'">
        <div class="admin-card" style="padding:1.25rem;margin-bottom:1rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Blog Bölümü Başlığı</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="admin-form-label">Başlık</label>
              <input v-model="settings.blogSectionTitle" class="admin-input" placeholder="Son Yazılar" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Alt Başlık</label>
              <input v-model="settings.blogSectionSubtitle" class="admin-input" placeholder="Filtre ve otomotiv hakkında güncel içerikler" />
            </div>
          </div>
        </div>

        <div class="admin-card" style="padding:1.25rem">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">
            <h6 style="font-weight:600;font-size:0.88rem;margin:0">Blog Yazıları</h6>
            <div style="display:flex;gap:0.5rem;align-items:center">
              <NuxtLink to="/admin/blog" class="btn-admin btn-admin-outline btn-admin-sm">
                <i class="bi bi-list-ul"></i> Tümünü Yönet
              </NuxtLink>
              <button class="btn-admin btn-admin-primary btn-admin-sm" :disabled="savingBlogs" @click="saveBlogs">
                <span v-if="savingBlogs" class="admin-spinner" style="width:12px;height:12px"></span>
                <template v-else><i class="bi bi-check-lg"></i> Blog Kaydet</template>
              </button>
            </div>
          </div>

          <div v-if="!allBlogs.length" style="color:#94a3b8;font-size:0.88rem;padding:1rem 0">
            Henüz blog yazısı yok. <NuxtLink to="/admin/blog" style="color:#3b82f6">Buradan ekleyebilirsiniz.</NuxtLink>
          </div>

          <div v-for="(b, i) in allBlogs" :key="b.id" class="blog-edit-row">
            <div class="blog-edit-thumb">
              <img v-if="b.image" :src="b.image" style="width:48px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0" />
              <div v-else class="blog-edit-thumb-placeholder"><i class="bi bi-image"></i></div>
            </div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ b.title }}</div>
              <div style="font-size:0.78rem;color:#94a3b8">{{ b.category }}</div>
            </div>
            <label class="admin-toggle" style="flex-shrink:0;margin:0">
              <input type="checkbox" v-model="b.featured" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Öne Çıkan</span>
            </label>
            <label class="admin-toggle" style="flex-shrink:0;margin:0">
              <input type="checkbox" v-model="b.active" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Aktif</span>
            </label>
            <NuxtLink :to="`/admin/blog/${b.id}`" class="btn-admin-icon" style="color:#3b82f6;flex-shrink:0">
              <i class="bi bi-pencil"></i>
            </NuxtLink>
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
.upload-controls { display: flex; flex-direction: column; gap: 0.25rem; }

/* Draggable tabs */
.draggable-tabs { user-select: none; }

.draggable-tabs .admin-tab {
  cursor: grab;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: opacity 0.15s, background 0.15s, border-color 0.15s;
}

.draggable-tabs .admin-tab:active { cursor: grabbing; }

.draggable-tabs .admin-tab.dragging {
  opacity: 0.4;
}

.draggable-tabs .admin-tab.drag-over {
  background: #eff6ff;
  border-color: #3b82f6;
  color: #3b82f6;
}

.drag-handle {
  font-size: 12px;
  color: #cbd5e1;
  cursor: grab;
}

/* Service cards */
.service-edit-card {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 0.75rem;
  background: #fafafa;
}
.service-edit-card:last-child { margin-bottom: 0; }

.service-preview-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  flex-shrink: 0;
}

.color-picker-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.color-input {
  width: 38px;
  height: 38px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 2px;
  cursor: pointer;
  flex-shrink: 0;
}

/* Blog rows */
.blog-edit-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f1f5f9;
}
.blog-edit-row:last-child { border-bottom: none; }

.blog-edit-thumb {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
}

.blog-edit-thumb-placeholder {
  width: 48px;
  height: 48px;
  background: #f1f5f9;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #cbd5e1;
  font-size: 20px;
}
</style>
