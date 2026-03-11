<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: items, pending, refresh } = await useAsyncData('admin-products', () =>
  $fetch<any[]>(`${apiBase}/products`)
)

const searchQuery = ref('')
const filterStatus = ref('')
const filterCategory = ref('')

const categories = computed(() => {
  const set = new Set((items.value ?? []).map((p: any) => p.category).filter(Boolean))
  return [...set].sort()
})

const filteredItems = computed(() => {
  let list = items.value ?? []
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter((p: any) =>
      p.title?.toLowerCase().includes(q) ||
      p.productCode?.toLowerCase().includes(q) ||
      p.brand?.toLowerCase().includes(q)
    )
  }
  if (filterStatus.value === 'active') list = list.filter((p: any) => p.active)
  if (filterStatus.value === 'passive') list = list.filter((p: any) => !p.active)
  if (filterCategory.value) list = list.filter((p: any) => p.category === filterCategory.value)
  return list
})

const { currentPage, perPage, paginatedItems, totalPages, pageNumbers, goToPage, startIndex, endIndex, totalItems } = useAdminPagination(filteredItems)
const perPageStr = computed({ get: () => String(perPage.value), set: (v) => { if (v) perPage.value = Number(v) } })
const categoryOptions = computed(() => [{ value: '', label: 'Tümü' }, ...categories.value.map((c: string) => ({ value: c, label: c }))])

const clearFilters = () => { searchQuery.value = ''; filterStatus.value = ''; filterCategory.value = '' }

const remove = async (id: string) => {
  const ok = await confirm({ title: 'Bu ürünü silmek istediğinize emin misiniz?', message: 'Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/products/${id}`, { method: 'DELETE' })
  toast.success('Ürün silindi')
  await refresh()
}

const excelInput = ref<HTMLInputElement | null>(null)
const showExcelModal = ref(false)
const importing = ref(false)
const importMode = ref<'add' | 'replace'>('add')
const excelFileName = ref('')
const importResult = ref<{ imported?: number; skipped?: number; error?: string } | null>(null)
let pendingExcelFile: File | null = null

const onExcelFile = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  pendingExcelFile = file
  excelFileName.value = file.name
  importResult.value = null
  showExcelModal.value = true
  if (excelInput.value) excelInput.value.value = ''
}

const doImport = async () => {
  if (!pendingExcelFile) return
  importing.value = true
  importResult.value = null
  try {
    const formData = new FormData()
    formData.append('file', pendingExcelFile)
    const token = useState<string | null>('admin_token').value
    const res = await $fetch<{ imported: number; skipped: number }>(
      `${apiBase}/products/import-excel?mode=${importMode.value}`,
      {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      }
    )
    importResult.value = res
    await refresh()
  } catch (err: any) {
    importResult.value = { error: err?.data?.message ?? 'İçe aktarma başarısız.' }
  } finally {
    importing.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-filter">
      <div class="admin-filter-title">Gelişmiş Filtreleme</div>
      <div class="admin-filter-row">
        <div class="admin-filter-group">
          <label>Ürün Kodu / Başlık / Marka</label>
          <input v-model="searchQuery" class="admin-input" placeholder="Ara..." />
        </div>
        <div class="admin-filter-group">
          <label>Kategori</label>
          <AdminSelect v-model="filterCategory" :options="categoryOptions" />
        </div>
        <div class="admin-filter-group">
          <label>Durum</label>
          <AdminSelect v-model="filterStatus" :options="[{value:'',label:'Tümü'},{value:'active',label:'Aktif'},{value:'passive',label:'Pasif'}]" />
        </div>
        <div class="admin-filter-actions">
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="clearFilters">
            <i class="bi bi-x-lg"></i> Temizle
          </button>
        </div>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-table-header">
        <h3>Ürünler <span class="count-badge">{{ totalItems }}</span></h3>
        <div class="d-flex gap-2">
          <label class="btn-admin btn-admin-outline" style="cursor:pointer;margin:0" :class="{ disabled: importing }">
            <span v-if="importing" class="admin-spinner" style="width:14px;height:14px;border-width:2px"></span>
            <i v-else class="bi bi-file-earmark-excel"></i> Excel İçe Aktar
            <input type="file" accept=".xlsx,.xls" class="d-none" ref="excelInput" @change="onExcelFile" />
          </label>
          <NuxtLink to="/admin/products/yeni" class="btn-admin btn-admin-primary">
            <i class="bi bi-plus-lg"></i> Yeni Ürün
          </NuxtLink>
        </div>
      </div>

      <div v-if="pending" class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
      <div v-else-if="!filteredItems.length" class="admin-empty">
        <i class="bi bi-box-seam"></i>
        <p>Ürün bulunamadı</p>
      </div>
      <template v-else>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Ürün Kodu</th>
              <th>Başlık</th>
              <th>Kategori</th>
              <th>Marka</th>
              <th style="width:80px">Durum</th>
              <th style="width:90px">İşlem</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedItems" :key="item.id">
              <td><code style="font-size:0.78rem;color:#475569">{{ item.productCode }}</code></td>
              <td style="font-weight:500;font-size:0.84rem">{{ item.title }}</td>
              <td><span class="badge-status badge-info">{{ item.category ?? '—' }}</span></td>
              <td style="font-size:0.82rem;color:#64748b">{{ item.brand ?? '—' }}</td>
              <td>
                <span :class="['badge-status', item.active ? 'badge-success' : 'badge-muted']">
                  {{ item.active ? 'Aktif' : 'Pasif' }}
                </span>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <NuxtLink :to="`/admin/products/${item.id}`" class="btn-admin-icon"><i class="bi bi-pencil"></i></NuxtLink>
                  <button class="btn-admin-icon danger" @click="remove(item.id)"><i class="bi bi-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="totalPages > 1" class="admin-pagination">
          <div class="admin-pagination-info">{{ startIndex + 1 }}-{{ endIndex }} / {{ totalItems }} kayıt</div>
          <div class="d-flex gap-1">
            <button class="admin-pagination-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
              <i class="bi bi-chevron-left"></i>
            </button>
            <template v-for="p in pageNumbers" :key="p">
              <span v-if="p === '...'" class="admin-pagination-btn" style="pointer-events:none">...</span>
              <button v-else class="admin-pagination-btn" :class="{ active: p === currentPage }" @click="goToPage(+p)">{{ p }}</button>
            </template>
            <button class="admin-pagination-btn" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
          <AdminSelect v-model="perPageStr" :options="[{value:'10',label:'10'},{value:'25',label:'25'},{value:'50',label:'50'}]" style="min-width:80px" />
        </div>
      </template>
    </div>

    <div v-if="showExcelModal" class="admin-modal-backdrop" @click.self="showExcelModal = false">
      <div class="admin-modal" style="max-width:480px">
        <div class="admin-modal-header">
          <h3><i class="bi bi-file-earmark-excel" style="color:#10b981"></i> Excel İçe Aktar</h3>
          <button class="btn-admin-icon" @click="showExcelModal = false"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="admin-modal-body">
          <div style="background:#f0f9ff;border-radius:8px;padding:0.75rem;font-size:0.82rem;color:#0369a1;margin-bottom:1rem">
            <strong>Beklenen sütun sırası:</strong><br>
            A: Marka | B: OEM Kodu | C: Mann | D: Mahle | E: Bosch | F: UFI
          </div>
          <p style="font-size:0.82rem;color:#64748b;margin-bottom:1rem">Seçilen dosya: <strong>{{ excelFileName }}</strong></p>
          <div style="margin-bottom:1rem">
            <label class="admin-form-label">Aktarma Modu</label>
            <div class="d-flex gap-3">
              <label style="font-size:0.82rem;display:flex;align-items:center;gap:0.35rem;cursor:pointer">
                <input type="radio" v-model="importMode" value="add" /> Mevcut ürünlere ekle
              </label>
              <label style="font-size:0.82rem;display:flex;align-items:center;gap:0.35rem;cursor:pointer;color:#ef4444">
                <input type="radio" v-model="importMode" value="replace" /> Tüm ürünleri sil, yeniden yükle
              </label>
            </div>
          </div>
          <div v-if="importResult" style="border-radius:8px;padding:0.75rem;font-size:0.82rem" :style="{ background: importResult.error ? '#fef2f2' : '#f0fdf4', color: importResult.error ? '#dc2626' : '#16a34a' }">
            <span v-if="importResult.error">{{ importResult.error }}</span>
            <span v-else>✅ <strong>{{ importResult.imported }}</strong> ürün aktarıldı, {{ importResult.skipped }} satır atlandı.</span>
          </div>
        </div>
        <div class="admin-modal-footer">
          <button class="btn-admin btn-admin-outline" @click="showExcelModal = false">İptal</button>
          <button class="btn-admin btn-admin-primary" @click="doImport" :disabled="importing">
            <div v-if="importing" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
            <template v-else><i class="bi bi-upload"></i> Aktarı Başlat</template>
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped></style>
