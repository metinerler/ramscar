<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { confirm } = useConfirm()
const router = useRouter()

const customers = ref<any[]>([])
const stats = ref<any>({ total: 0, active: 0, totalDebt: 0, totalPaid: 0, balance: 0 })
const loading = ref(true)
const search = ref('')

const filteredCustomers = computed(() => {
  if (!search.value) return customers.value
  const q = search.value.toLowerCase()
  return customers.value.filter(c =>
    c.name?.toLowerCase().includes(q) ||
    c.company?.toLowerCase().includes(q) ||
    c.phone?.includes(q) ||
    c.email?.toLowerCase().includes(q)
  )
})

const balance = (c: any) => (c.totalDebt || 0) - (c.totalPaid || 0)

const load = async () => {
  loading.value = true
  try {
    const [c, s] = await Promise.all([authFetch('/customers'), authFetch('/customers/stats')])
    customers.value = c as any[]
    stats.value = s
  } finally { loading.value = false }
}

const deleteCustomer = async (c: any) => {
  const ok = await confirm({ title: `"${c.name}" silinsin mi?`, message: 'Müşteriye ait tüm sipariş ve ödeme kayıtları etkilenebilir.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/customers/${c.id}`, { method: 'DELETE' })
  toast.success('Müşteri silindi')
  await load()
}

const fmt = (n: number) => (n ?? 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'

await load()
</script>

<template>
  <div>
    <!-- Header -->
    <div class="admin-table-header" style="margin-bottom:1.25rem">
      <div>
        <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:#1e293b">Müşteriler</h3>
        <p style="font-size:0.78rem;color:#94a3b8;margin:0.25rem 0 0">Müşteri yönetimi ve cari takip</p>
      </div>
      <NuxtLink to="/admin/musteriler/olustur" class="btn-admin btn-admin-primary">
        <i class="bi bi-person-plus"></i> Yeni Müşteri
      </NuxtLink>
    </div>

    <!-- Stats -->
    <div class="row g-3" style="margin-bottom:1.25rem">
      <div class="col-6 col-md-3">
        <div class="admin-card" style="padding:1rem 1.25rem">
          <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Toplam Müşteri</div>
          <div style="font-size:1.6rem;font-weight:800;color:#1e293b">{{ stats.total }}</div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="admin-card" style="padding:1rem 1.25rem;border-bottom:3px solid #3b82f6">
          <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Aktif</div>
          <div style="font-size:1.6rem;font-weight:800;color:#3b82f6">{{ stats.active }}</div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="admin-card" style="padding:1rem 1.25rem;border-bottom:3px solid #ef4444">
          <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Toplam Borç</div>
          <div style="font-size:1.3rem;font-weight:800;color:#ef4444">{{ fmt(stats.totalDebt) }}</div>
        </div>
      </div>
      <div class="col-6 col-md-3">
        <div class="admin-card" style="padding:1rem 1.25rem;border-bottom:3px solid #10b981">
          <div style="font-size:0.7rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Toplam Tahsilat</div>
          <div style="font-size:1.3rem;font-weight:800;color:#10b981">{{ fmt(stats.totalPaid) }}</div>
        </div>
      </div>
    </div>

    <!-- Search -->
    <div style="display:flex;gap:8px;margin-bottom:1rem">
      <div style="position:relative;flex:1;max-width:340px">
        <i class="bi bi-search" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#94a3b8;font-size:0.8rem"></i>
        <input v-model="search" class="admin-input" style="padding-left:32px" placeholder="İsim, firma, telefon, e-posta..." />
      </div>
    </div>

    <!-- Table -->
    <div class="admin-card">
      <div v-if="loading" style="padding:3rem;text-align:center">
        <span class="admin-spinner" style="width:28px;height:28px"></span>
      </div>
      <div v-else-if="!filteredCustomers.length" style="padding:3.5rem;text-align:center;color:#94a3b8">
        <i class="bi bi-person-x" style="font-size:2.5rem;display:block;margin-bottom:10px;opacity:.4"></i>
        <div style="font-size:0.9rem">Müşteri bulunamadı</div>
        <NuxtLink to="/admin/musteriler/olustur" class="btn-admin btn-admin-primary" style="margin-top:14px">
          <i class="bi bi-person-plus"></i> İlk Müşteriyi Ekle
        </NuxtLink>
      </div>
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>Müşteri</th>
            <th>Telefon</th>
            <th>Şehir</th>
            <th style="text-align:right">Borç</th>
            <th style="text-align:right">Tahsilat</th>
            <th style="text-align:right">Bakiye</th>
            <th>Durum</th>
            <th style="text-align:right">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="c in filteredCustomers"
            :key="c.id"
            style="cursor:pointer;transition:background .12s"
            @click="router.push(`/admin/musteriler/${c.id}`)"
          >
            <td>
              <div style="font-weight:600;font-size:0.88rem;color:#1e293b">{{ c.name }}</div>
              <div v-if="c.company" style="font-size:0.74rem;color:#94a3b8">{{ c.company }}</div>
            </td>
            <td style="font-size:0.84rem;color:#475569">{{ c.phone || '—' }}</td>
            <td style="font-size:0.82rem;color:#64748b">{{ c.city || '—' }}</td>
            <td style="text-align:right;font-size:0.84rem;font-weight:600;color:#ef4444">
              {{ fmt(c.totalDebt || 0) }}
            </td>
            <td style="text-align:right;font-size:0.84rem;font-weight:600;color:#10b981">
              {{ fmt(c.totalPaid || 0) }}
            </td>
            <td style="text-align:right">
              <span
                style="font-size:0.84rem;font-weight:700;padding:2px 10px;border-radius:6px"
                :style="balance(c) > 0 ? 'color:#ef4444;background:#fef2f2' : balance(c) < 0 ? 'color:#10b981;background:#f0fdf4' : 'color:#64748b;background:#f1f5f9'"
              >
                {{ fmt(balance(c)) }}
              </span>
            </td>
            <td>
              <span
                style="font-size:0.75rem;font-weight:600;padding:2px 10px;border-radius:20px"
                :style="c.isActive ? 'background:#f0fdf4;color:#16a34a' : 'background:#f1f5f9;color:#94a3b8'"
              >
                {{ c.isActive ? 'Aktif' : 'Pasif' }}
              </span>
            </td>
            <td style="text-align:right" @click.stop>
              <div style="display:flex;gap:4px;justify-content:flex-end">
                <NuxtLink :to="`/admin/musteriler/${c.id}`" class="btn-admin-icon" style="color:#6366f1" title="Detay">
                  <i class="bi bi-eye"></i>
                </NuxtLink>
                <NuxtLink :to="`/admin/musteriler/olustur?id=${c.id}`" class="btn-admin-icon" style="color:#64748b" title="Düzenle">
                  <i class="bi bi-pencil"></i>
                </NuxtLink>
                <button class="btn-admin-icon danger" title="Sil" @click="deleteCustomer(c)">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<style scoped>
</style>
