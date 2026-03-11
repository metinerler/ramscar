<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: items, pending, refresh } = await useAsyncData('admin-blog', () =>
  $fetch<any[]>(`${apiBase}/blog`)
)

const formatDate = (d: string) => d ? new Date(d).toLocaleDateString('tr-TR') : '—'

const searchQuery = ref('')
const filterStatus = ref('')

const filteredItems = computed(() => {
  let list = items.value ?? []
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter((i: any) => i.title?.toLowerCase().includes(q) || i.category?.toLowerCase().includes(q) || i.author?.toLowerCase().includes(q))
  }
  if (filterStatus.value === 'published') list = list.filter((i: any) => i.published)
  if (filterStatus.value === 'draft') list = list.filter((i: any) => !i.published)
  return list
})

const { currentPage, perPage, paginatedItems, totalPages, pageNumbers, goToPage, startIndex, endIndex, totalItems } = useAdminPagination(filteredItems)
const perPageStr = computed({ get: () => String(perPage.value), set: (v) => { if (v) perPage.value = Number(v) } })

const clearFilters = () => { searchQuery.value = ''; filterStatus.value = '' }

const remove = async (id: string) => {
  const ok = await confirm({ title: 'Bu yazıyı silmek istediğinize emin misiniz?', message: 'Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/blog/${id}`, { method: 'DELETE' })
  toast.success('Yazı silindi')
  await refresh()
}
</script>

<template>
  <div>
    <div class="admin-filter">
      <div class="admin-filter-title">Gelişmiş Filtreleme</div>
      <div class="admin-filter-row">
        <div class="admin-filter-group">
          <label>Başlık / Kategori / Yazar</label>
          <input v-model="searchQuery" class="admin-input" placeholder="Ara..." />
        </div>
        <div class="admin-filter-group">
          <label>Durum</label>
          <AdminSelect v-model="filterStatus" :options="[{value:'',label:'Tümü'},{value:'published',label:'Yayında'},{value:'draft',label:'Taslak'}]" />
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
        <h3>Blog Yazıları <span class="count-badge">{{ totalItems }}</span></h3>
        <NuxtLink to="/admin/blog/yeni" class="btn-admin btn-admin-primary">
          <i class="bi bi-plus-lg"></i> Yeni Yazı
        </NuxtLink>
      </div>

      <div v-if="pending" class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
      <div v-else-if="!filteredItems.length" class="admin-empty">
        <i class="bi bi-file-earmark-text"></i>
        <p>Henüz blog yazısı yok</p>
      </div>
      <template v-else>
        <table class="admin-table">
          <thead>
            <tr>
              <th>Başlık</th>
              <th>Kategori</th>
              <th>Yazar</th>
              <th>Tarih</th>
              <th style="width:80px">Durum</th>
              <th style="width:90px">İşlem</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedItems" :key="item.id">
              <td>
                <div style="font-weight:500;font-size:0.84rem">{{ item.title }}</div>
                <div style="font-size:0.75rem;color:#94a3b8">/blog/{{ item.slug }}</div>
              </td>
              <td><span class="badge-status badge-info">{{ item.category || '—' }}</span></td>
              <td style="font-size:0.82rem;color:#64748b">{{ item.author ?? '—' }}</td>
              <td style="font-size:0.82rem;color:#64748b">{{ item.date ?? formatDate(item.createdAt) }}</td>
              <td>
                <span :class="['badge-status', item.published ? 'badge-success' : 'badge-muted']">
                  {{ item.published ? 'Yayında' : 'Taslak' }}
                </span>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <NuxtLink :to="`/admin/blog/${item.id}`" class="btn-admin-icon"><i class="bi bi-pencil"></i></NuxtLink>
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
