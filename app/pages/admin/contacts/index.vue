<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()

const { data: items, pending, refresh } = await useAsyncData('admin-contacts', () =>
  authFetch<any[]>('/contacts')
)

const searchQuery = ref('')
const filterStatus = ref('')

const unreadCount = computed(() => (items.value ?? []).filter((c: any) => !c.isRead).length)
const formatDate = (d: string) => d ? new Date(d).toLocaleString('tr-TR') : '—'

const filteredItems = computed(() => {
  let list = items.value ?? []
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter((c: any) => c.name?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.serviceType?.toLowerCase().includes(q))
  }
  if (filterStatus.value === 'read') list = list.filter((c: any) => c.isRead)
  if (filterStatus.value === 'unread') list = list.filter((c: any) => !c.isRead)
  return list
})

const { currentPage, perPage, paginatedItems, totalPages, pageNumbers, goToPage, startIndex, endIndex, totalItems } = useAdminPagination(filteredItems)
const perPageStr = computed({ get: () => String(perPage.value), set: (v) => { if (v) perPage.value = Number(v) } })

const clearFilters = () => { searchQuery.value = ''; filterStatus.value = '' }

const markRead = async (item: any) => {
  if (!item.isRead) {
    await authFetch(`/contacts/${item.id}/read`, { method: 'PATCH' })
    item.isRead = true
  }
}

const remove = async (id: string) => {
  const ok = await confirm({ title: 'Bu formu silmek istediğinize emin misiniz?', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/contacts/${id}`, { method: 'DELETE' })
  toast.success('Form silindi')
  await refresh()
}
</script>

<template>
  <div>
    <div class="admin-filter">
      <div class="admin-filter-title">Gelişmiş Filtreleme</div>
      <div class="admin-filter-row">
        <div class="admin-filter-group">
          <label>İsim / E-posta / Konu</label>
          <input v-model="searchQuery" class="admin-input" placeholder="Ara..." />
        </div>
        <div class="admin-filter-group">
          <label>Durum</label>
          <AdminSelect v-model="filterStatus" :options="[{value:'',label:'Tümü'},{value:'unread',label:'Okunmamış'},{value:'read',label:'Okunmuş'}]" />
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
        <h3>İletişim Formları <span class="count-badge">{{ totalItems }}</span></h3>
        <span v-if="unreadCount > 0" class="badge-status badge-danger">{{ unreadCount }} okunmamış</span>
      </div>

      <div v-if="pending" class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
      <div v-else-if="!filteredItems.length" class="admin-empty">
        <i class="bi bi-envelope"></i>
        <p>Henüz form gelmedi</p>
      </div>
      <template v-else>
        <table class="admin-table">
          <thead>
            <tr>
              <th>İsim</th>
              <th>E-posta</th>
              <th>Telefon</th>
              <th>Konu</th>
              <th>Tarih</th>
              <th style="width:80px">Durum</th>
              <th style="width:90px">İşlem</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedItems" :key="item.id" :style="!item.isRead ? { fontWeight: 600 } : {}">
              <td style="font-size:0.84rem">{{ item.name }}</td>
              <td><a :href="`mailto:${item.email}`" style="color:var(--admin-accent);text-decoration:none;font-size:0.82rem">{{ item.email }}</a></td>
              <td style="font-size:0.82rem;color:#64748b">{{ item.phone ?? '—' }}</td>
              <td style="font-size:0.82rem;color:#64748b">{{ item.serviceType ?? '—' }}</td>
              <td style="font-size:0.82rem;color:#64748b">{{ formatDate(item.createdAt) }}</td>
              <td>
                <span :class="['badge-status', item.isRead ? 'badge-muted' : 'badge-info']">{{ item.isRead ? 'Okundu' : 'Yeni' }}</span>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <NuxtLink :to="`/admin/contacts/${item.id}`" class="btn-admin-icon" title="Görüntüle"><i class="bi bi-eye"></i></NuxtLink>
                  <button class="btn-admin-icon danger" @click="remove(item.id)" title="Sil"><i class="bi bi-trash"></i></button>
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
