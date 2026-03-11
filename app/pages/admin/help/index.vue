<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: categories, pending, refresh } = await useAsyncData('admin-help', () =>
  $fetch<any[]>(`${apiBase}/help/categories`)
)

const sorted = computed(() => [...(categories.value ?? [])].sort((a: any, b: any) => a.order - b.order))

const searchQuery = ref('')
const filterStatus = ref('')

const filteredCategories = computed(() => {
  let items = sorted.value
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    items = items.filter((c: any) =>
      c.title.toLowerCase().includes(q) ||
      c.description?.toLowerCase().includes(q) ||
      c.sections?.some((s: any) => s.title.toLowerCase().includes(q))
    )
  }
  if (filterStatus.value === 'active') items = items.filter((c: any) => c.active)
  if (filterStatus.value === 'passive') items = items.filter((c: any) => !c.active)
  return items
})

const totalSections = computed(() => (categories.value ?? []).reduce((sum: number, c: any) => sum + (c.sections?.length || 0), 0))

const clearFilters = () => {
  searchQuery.value = ''
  filterStatus.value = ''
}

const removeCat = async (id: string) => {
  const ok = await confirm({ title: 'Kategoriyi sil?', message: 'Bu kategori ve tüm alt bölümleri silinecek. Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/help/categories/${id}`, { method: 'DELETE' })
  toast.success('Kategori silindi')
  await refresh()
}

const removeSec = async (id: string) => {
  const ok = await confirm({ title: 'Bu bölümü silmek istediğinize emin misiniz?', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/help/sections/${id}`, { method: 'DELETE' })
  toast.success('Bölüm silindi')
  await refresh()
}

const expandedCat = ref<string | null>(null)
const toggleCat = (id: string) => {
  expandedCat.value = expandedCat.value === id ? null : id
}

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

const filledFieldCount = (sec: any) => {
  return sectionFields.filter(f => sec[f.key] && sec[f.key].trim()).length
}
</script>

<template>
  <div>
    <div class="admin-filter">
      <div class="admin-filter-title">Gelişmiş Filtreleme</div>
      <div class="admin-filter-row">
        <div class="admin-filter-group">
          <label>Kategori / Bölüm Ara</label>
          <input v-model="searchQuery" class="admin-input" placeholder="Başlık veya açıklama ara..." />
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
        <h3>Yardım Merkezi <span class="count-badge">{{ sorted.length }}</span></h3>
        <div class="d-flex gap-2 align-items-center">
          <span class="badge-status badge-info">{{ totalSections }} bölüm</span>
          <NuxtLink to="/admin/help/kategori/yeni" class="btn-admin btn-admin-primary">
            <i class="bi bi-plus-lg"></i> Yeni Kategori
          </NuxtLink>
        </div>
      </div>

      <div v-if="pending" class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
      <div v-else-if="!filteredCategories.length" class="admin-empty">
        <i class="bi bi-life-preserver"></i>
        <p>Henüz kategori yok veya filtreye uygun sonuç bulunamadı</p>
      </div>

      <div v-else>
        <div v-for="cat in filteredCategories" :key="cat.id" class="help-cat-block">
          <div class="help-cat-row" @click="toggleCat(cat.id)">
            <div class="d-flex align-items-center gap-3 flex-grow-1">
              <span class="help-cat-icon">{{ cat.icon }}</span>
              <div>
                <div class="help-cat-title">{{ cat.title }}</div>
                <div class="help-cat-desc">{{ cat.description?.slice(0, 100) }}{{ cat.description?.length > 100 ? '…' : '' }}</div>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2">
              <span class="count-badge" style="font-size:0.68rem">{{ cat.sections?.length || 0 }} bölüm</span>
              <span :class="['badge-status', cat.active ? 'badge-success' : 'badge-muted']">
                {{ cat.active ? 'Aktif' : 'Pasif' }}
              </span>
              <NuxtLink :to="`/admin/help/kategori/${cat.id}`" class="btn-admin-icon" @click.stop title="Düzenle"><i class="bi bi-pencil"></i></NuxtLink>
              <button class="btn-admin-icon danger" @click.stop="removeCat(cat.id)" title="Sil"><i class="bi bi-trash"></i></button>
              <i :class="expandedCat === cat.id ? 'bi bi-chevron-up' : 'bi bi-chevron-down'" style="color:#94a3b8;font-size:0.9rem"></i>
            </div>
          </div>

          <div v-if="expandedCat === cat.id" class="help-sec-panel">
            <div class="help-sec-panel-header">
              <span class="help-sec-panel-title">Bölümler</span>
              <NuxtLink :to="`/admin/help/bolum/yeni?catId=${cat.id}`" class="btn-admin btn-admin-primary btn-admin-sm">
                <i class="bi bi-plus-lg"></i> Yeni Bölüm
              </NuxtLink>
            </div>
            <div v-if="!cat.sections?.length" class="admin-empty" style="padding:1.5rem">
              <p>Bu kategoride henüz bölüm yok</p>
            </div>
            <table v-else class="admin-table">
              <thead>
                <tr>
                  <th style="width:50px">Sıra</th>
                  <th>Başlık</th>
                  <th>Etiketler</th>
                  <th style="width:90px">İçerik</th>
                  <th style="width:80px">Durum</th>
                  <th style="width:90px">İşlem</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sec in [...(cat.sections || [])].sort((a: any, b: any) => a.order - b.order)" :key="sec.id">
                  <td><span class="help-sec-order">{{ sec.order }}</span></td>
                  <td>
                    <div style="font-weight:500;font-size:0.84rem">{{ sec.title }}</div>
                    <div style="font-size:0.75rem;color:#94a3b8">{{ sec.description?.slice(0, 60) }}</div>
                  </td>
                  <td>
                    <div class="d-flex flex-wrap gap-1">
                      <span v-for="tag in (sec.tags || []).slice(0, 3)" :key="tag" class="badge-status badge-info" style="font-size:0.65rem">{{ tag }}</span>
                      <span v-if="(sec.tags || []).length > 3" class="badge-status badge-muted" style="font-size:0.65rem">+{{ sec.tags.length - 3 }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="badge-status" :class="filledFieldCount(sec) >= 8 ? 'badge-success' : filledFieldCount(sec) >= 4 ? 'badge-warning' : 'badge-danger'">
                      {{ filledFieldCount(sec) }}/10
                    </span>
                  </td>
                  <td>
                    <span :class="['badge-status', sec.active ? 'badge-success' : 'badge-muted']">{{ sec.active ? 'Aktif' : 'Pasif' }}</span>
                  </td>
                  <td>
                    <div class="d-flex gap-1">
                      <NuxtLink :to="`/admin/help/bolum/${sec.id}`" class="btn-admin-icon"><i class="bi bi-pencil"></i></NuxtLink>
                      <button class="btn-admin-icon danger" @click="removeSec(sec.id)"><i class="bi bi-trash"></i></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.help-cat-block { border-bottom: 1px solid #f1f5f9; }
.help-cat-block:last-child { border-bottom: none; }
.help-cat-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  cursor: pointer;
  transition: background 0.12s;
}
.help-cat-row:hover { background: #fafbfc; }
.help-cat-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
  border-radius: 10px;
  flex-shrink: 0;
}
.help-cat-title { font-weight: 600; font-size: 0.9rem; color: #1e293b; }
.help-cat-desc { font-size: 0.78rem; color: #94a3b8; margin-top: 1px; }

.help-sec-panel { background: #f8fafc; border-top: 1px solid #e2e8f0; }
.help-sec-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  border-bottom: 1px solid #e2e8f0;
}
.help-sec-panel-title {
  font-size: 0.82rem;
  font-weight: 600;
  color: #475569;
}
.help-sec-order {
  width: 26px;
  height: 26px;
  background: #e2e8f0;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.72rem;
  color: #64748b;
}
</style>
