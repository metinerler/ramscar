<template>
  <div>
    <div class="d-flex align-items-center justify-content-between mb-4">
      <div>
        <h2 class="h4 fw-bold mb-0">Sayfa İçerikleri</h2>
        <p class="text-muted small mb-0">Hero metinleri ve SEO bilgilerini yönetin</p>
      </div>
      <button class="btn btn-primary" @click="openModal()">
        <i class="bi bi-plus-lg me-2"></i>Yeni Sayfa
      </button>
    </div>

    <div class="admin-card">
      <div v-if="pending" class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
      <div v-else-if="!items?.length" class="text-center py-5 text-muted">
        <i class="bi bi-window-stack fs-2 d-block mb-2"></i>Henüz sayfa yok
      </div>
      <table v-else class="table table-hover mb-0 align-middle">
        <thead class="table-light">
          <tr>
            <th>Slug</th>
            <th>Başlık</th>
            <th>Açıklama</th>
            <th>Durum</th>
            <th class="text-end">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td><code class="small">{{ item.slug }}</code></td>
            <td class="fw-semibold">{{ item.title }}</td>
            <td class="small text-muted">{{ item.description?.slice(0, 60) }}{{ item.description?.length > 60 ? '…' : '' }}</td>
            <td>
              <span :class="item.published ? 'badge bg-success-subtle text-success' : 'badge bg-secondary-subtle text-secondary'">
                {{ item.published ? 'Yayında' : 'Gizli' }}
              </span>
            </td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-primary me-1" @click="openModal(item)">
                <i class="bi bi-pencil"></i>
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="remove(item.id)">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="modal-backdrop-custom" @click.self="showModal = false">
      <div class="modal-panel modal-panel-lg">
        <div class="modal-panel-header">
          <h6 class="mb-0 fw-semibold">{{ editing ? 'Sayfayı Düzenle' : 'Yeni Sayfa' }}</h6>
          <button class="btn-close" @click="showModal = false"></button>
        </div>
        <div class="modal-panel-body">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Slug * <span class="text-muted small">(örn: hakkimizda)</span></label>
              <input v-model="form.slug" class="form-control" required />
            </div>
            <div class="col-md-6">
              <label class="form-label">Başlık *</label>
              <input v-model="form.title" class="form-control" required />
            </div>
            <div class="col-12">
              <label class="form-label">Açıklama</label>
              <textarea v-model="form.description" class="form-control" rows="2"></textarea>
            </div>
            <div class="col-md-8">
              <label class="form-label">Hero Başlık</label>
              <input v-model="form.heroTitle" class="form-control" />
            </div>
            <div class="col-md-4">
              <label class="form-label">Hero Resim URL</label>
              <input v-model="form.heroImage" class="form-control" />
            </div>
            <div class="col-12">
              <label class="form-label">Hero Alt Başlık</label>
              <textarea v-model="form.heroSubtitle" class="form-control" rows="2"></textarea>
            </div>
            <div class="col-12">
              <label class="form-label">İçerik (JSON veya metin)</label>
              <textarea v-model="contentStr" class="form-control" rows="6" placeholder='{"sections": []}'></textarea>
              <div class="form-text">Gelişmiş içerik yönetimi için JSON formatı kullanabilirsiniz.</div>
            </div>

            <div class="col-12 border-top pt-3">
              <h6 class="small fw-semibold text-muted text-uppercase mb-2">SEO</h6>
            </div>
            <div class="col-md-6">
              <label class="form-label">SEO Başlık</label>
              <input v-model="seoTitle" class="form-control" />
            </div>
            <div class="col-md-6">
              <label class="form-label">SEO Açıklama</label>
              <input v-model="seoDescription" class="form-control" />
            </div>

            <div class="col-md-6">
              <div class="form-check form-switch mt-2">
                <input v-model="form.published" class="form-check-input" type="checkbox" id="page-pub" />
                <label class="form-check-label" for="page-pub">Yayında</label>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-panel-footer">
          <button class="btn btn-outline-secondary" @click="showModal = false">İptal</button>
          <button class="btn btn-primary" @click="save" :disabled="saving">
            <span v-if="saving" class="spinner-border spinner-border-sm me-2"></span>
            Kaydet
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: items, pending, refresh } = await useAsyncData('admin-pages', () =>
  $fetch<any[]>(`${apiBase}/pages`)
)

const showModal = ref(false)
const saving = ref(false)
const editing = ref<string | null>(null)

const emptyForm = () => ({
  slug: '', title: '', description: '', heroTitle: '', heroSubtitle: '',
  heroImage: '', content: null, seo: null, published: true
})
const form = reactive<Record<string, any>>(emptyForm())
const contentStr = ref('')
const seoTitle = ref('')
const seoDescription = ref('')

const openModal = (item?: any) => {
  if (item) {
    editing.value = item.id
    Object.assign(form, { ...item })
    contentStr.value = item.content ? JSON.stringify(item.content, null, 2) : ''
    seoTitle.value = item.seo?.title ?? ''
    seoDescription.value = item.seo?.description ?? ''
  } else {
    editing.value = null
    Object.assign(form, emptyForm())
    contentStr.value = ''
    seoTitle.value = ''
    seoDescription.value = ''
  }
  showModal.value = true
}

const save = async () => {
  if (!form.slug || !form.title) return
  saving.value = true
  try {
    let parsedContent = null
    if (contentStr.value.trim()) {
      try { parsedContent = JSON.parse(contentStr.value) } catch { parsedContent = contentStr.value }
    }
    const payload = {
      ...form,
      content: parsedContent,
      seo: { title: seoTitle.value, description: seoDescription.value },
    }
    if (editing.value) {
      await authFetch(`/pages/${editing.value}`, { method: 'PUT', body: payload })
    } else {
      await authFetch('/pages', { method: 'POST', body: payload })
    }
    showModal.value = false
    toast.success('Sayfa kaydedildi')
    await refresh()
  } finally {
    saving.value = false
  }
}

const remove = async (id: string) => {
  const ok = await confirm({ title: 'Bu sayfayı silmek istediğinize emin misiniz?', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/pages/${id}`, { method: 'DELETE' })
  toast.success('Sayfa silindi')
  await refresh()
}
</script>

<style scoped>
.admin-card { background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }

.modal-backdrop-custom {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1050;
  display: flex; align-items: center; justify-content: center;
  padding: 1rem;
}
.modal-panel {
  background: #fff; border-radius: 16px; width: 100%;
  max-width: 640px; max-height: 90vh;
  display: flex; flex-direction: column;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
}
.modal-panel-lg { max-width: 800px; }
.modal-panel-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 1.25rem; border-bottom: 1px solid #f1f5f9;
}
.modal-panel-body { padding: 1.25rem; overflow-y: auto; flex: 1; }
.modal-panel-footer {
  display: flex; justify-content: flex-end; gap: 0.5rem;
  padding: 1rem 1.25rem; border-top: 1px solid #f1f5f9;
}
</style>
