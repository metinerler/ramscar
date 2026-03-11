<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: items, pending, refresh } = await useAsyncData('admin-services', () =>
  $fetch<any[]>(`${apiBase}/services`)
)

const sortedItems = computed(() => [...(items.value ?? [])].sort((a: any, b: any) => a.order - b.order))

const searchQuery = ref('')
const filterStatus = ref('')

const filteredItems = computed(() => {
  let list = sortedItems.value
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter((i: any) => i.title?.toLowerCase().includes(q) || i.shortTitle?.toLowerCase().includes(q))
  }
  if (filterStatus.value === 'active') list = list.filter((i: any) => i.active)
  if (filterStatus.value === 'passive') list = list.filter((i: any) => !i.active)
  if (filterStatus.value === 'featured') list = list.filter((i: any) => i.featured)
  return list
})

const { currentPage, perPage, paginatedItems, totalPages, pageNumbers, goToPage, startIndex, endIndex, totalItems } = useAdminPagination(filteredItems)
const perPageStr = computed({ get: () => String(perPage.value), set: (v) => { if (v) perPage.value = Number(v) } })

const clearFilters = () => { searchQuery.value = ''; filterStatus.value = '' }

const remove = async (id: string) => {
  const ok = await confirm({ title: 'Bu hizmeti silmek istediğinize emin misiniz?', message: 'Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/services/${id}`, { method: 'DELETE' })
  toast.success('Hizmet silindi')
  await refresh()
}
</script>

<template>
  <div>
    <div class="admin-filter">
      <div class="admin-filter-title">Gelişmiş Filtreleme</div>
      <div class="admin-filter-row">
        <div class="admin-filter-group">
          <label>Başlık Ara</label>
          <input v-model="searchQuery" class="admin-input" placeholder="Ara..." />
        </div>
        <div class="admin-filter-group">
          <label>Durum</label>
          <AdminSelect v-model="filterStatus" :options="[{value:'',label:'Tümü'},{value:'active',label:'Aktif'},{value:'passive',label:'Pasif'},{value:'featured',label:'Öne Çıkan'}]" />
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
        <h3>Hizmetler <span class="count-badge">{{ totalItems }}</span></h3>
        <NuxtLink to="/admin/services/yeni" class="btn-admin btn-admin-primary">
          <i class="bi bi-plus-lg"></i> Yeni Hizmet
        </NuxtLink>
      </div>

      <div v-if="pending" class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
      <div v-else-if="!filteredItems.length" class="admin-empty">
        <i class="bi bi-briefcase"></i>
        <p>Henüz hizmet yok</p>
      </div>
      <template v-else>
        <table class="admin-table">
          <thead>
            <tr>
              <th style="width:50px">Sıra</th>
              <th>Başlık</th>
              <th>İkon</th>
              <th style="width:80px">Durum</th>
              <th style="width:100px">Öne Çıkan</th>
              <th style="width:90px">İşlem</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedItems" :key="item.id">
              <td><span style="width:26px;height:26px;background:#e2e8f0;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:0.72rem;color:#64748b">{{ item.order }}</span></td>
              <td>
                <div style="font-weight:500;font-size:0.84rem">{{ item.title }}</div>
                <div style="font-size:0.75rem;color:#94a3b8">{{ item.subtitle || item.shortTitle || '' }}</div>
              </td>
              <td><i :class="`bi ${item.icon}`" style="font-size:1rem;color:#64748b"></i></td>
              <td>
                <span :class="['badge-status', item.active ? 'badge-success' : 'badge-muted']">
                  {{ item.active ? 'Aktif' : 'Pasif' }}
                </span>
              </td>
              <td>
                <span v-if="item.featured" class="badge-status badge-warning">
                  <i class="bi bi-star-fill"></i> Öne Çıkan
                </span>
                <span v-else style="color:#94a3b8;font-size:0.78rem">—</span>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <NuxtLink :to="`/admin/services/${item.id}`" class="btn-admin-icon"><i class="bi bi-pencil"></i></NuxtLink>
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

  </div>
</template>

<style scoped></style>
