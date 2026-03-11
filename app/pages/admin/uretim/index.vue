<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const router = useRouter()

const orders = ref<any[]>([])
const stats = ref<any>({ total: 0, beklemede: 0, uretimde: 0, kalite_kontrol: 0, tamamlandi: 0 })
const loading = ref(true)
const filterStatus = ref('')

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  beklemede:      { label: 'Beklemede',      color: '#f59e0b', bg: '#fffbeb', icon: 'bi-clock' },
  uretimde:       { label: 'Üretimde',       color: '#3b82f6', bg: '#eff6ff', icon: 'bi-gear-fill' },
  kalite_kontrol: { label: 'Kalite Kontrol', color: '#8b5cf6', bg: '#f5f3ff', icon: 'bi-check2-circle' },
  tamamlandi:     { label: 'Tamamlandı',     color: '#10b981', bg: '#f0fdf4', icon: 'bi-check-circle-fill' },
  iptal:          { label: 'İptal',          color: '#ef4444', bg: '#fef2f2', icon: 'bi-x-circle-fill' },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  low:    { label: 'Düşük',  color: '#94a3b8' },
  normal: { label: 'Normal', color: '#64748b' },
  high:   { label: 'Yüksek', color: '#f59e0b' },
  urgent: { label: 'Acil',   color: '#ef4444' },
}

const filteredOrders = computed(() =>
  filterStatus.value ? orders.value.filter(o => o.status === filterStatus.value) : orders.value
)

const load = async () => {
  loading.value = true
  try {
    const [o, s] = await Promise.all([
      authFetch('/production'),
      authFetch('/production/stats'),
    ])
    orders.value = o as any[]
    stats.value = s
  } finally { loading.value = false }
}

const deleteOrder = async (e: Event, order: any) => {
  e.stopPropagation()
  const ok = await confirm({
    title: `"${order.orderNo}" iş emrini sil?`,
    message: 'Bu işlem geri alınamaz.',
    type: 'danger',
    confirmText: 'Evet, sil',
  })
  if (!ok) return
  await authFetch(`/production/${order.id}`, { method: 'DELETE' })
  toast.success('İş emri silindi')
  await load()
}

await load()
</script>

<template>
  <div>
    <!-- Header -->
    <div class="admin-table-header" style="margin-bottom:1.25rem">
      <div>
        <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:#1e293b">Üretim Yönetimi</h3>
        <p style="font-size:0.78rem;color:#94a3b8;margin:0.25rem 0 0">Filtre üretim emirleri takibi</p>
      </div>
      <NuxtLink to="/admin/uretim/olustur" class="btn-admin btn-admin-primary">
        <i class="bi bi-plus-lg"></i> Yeni İş Emri
      </NuxtLink>
    </div>

    <!-- Stats -->
    <div class="row g-3" style="margin-bottom:1.25rem">
      <div class="col-6 col-sm-4 col-md">
        <div class="admin-card stat-card">
          <div class="stat-num">{{ stats.total }}</div>
          <div class="stat-label">Toplam</div>
        </div>
      </div>
      <div class="col-6 col-sm-4 col-md">
        <div class="admin-card stat-card" style="border-bottom:3px solid #f59e0b">
          <div class="stat-num" style="color:#f59e0b">{{ stats.beklemede }}</div>
          <div class="stat-label">Beklemede</div>
        </div>
      </div>
      <div class="col-6 col-sm-4 col-md">
        <div class="admin-card stat-card" style="border-bottom:3px solid #3b82f6">
          <div class="stat-num" style="color:#3b82f6">{{ stats.uretimde }}</div>
          <div class="stat-label">Üretimde</div>
        </div>
      </div>
      <div class="col-6 col-sm-4 col-md">
        <div class="admin-card stat-card" style="border-bottom:3px solid #8b5cf6">
          <div class="stat-num" style="color:#8b5cf6">{{ stats.kalite_kontrol }}</div>
          <div class="stat-label">Kalite K.</div>
        </div>
      </div>
      <div class="col-6 col-sm-4 col-md">
        <div class="admin-card stat-card" style="border-bottom:3px solid #10b981">
          <div class="stat-num" style="color:#10b981">{{ stats.tamamlandi }}</div>
          <div class="stat-label">Tamamlandı</div>
        </div>
      </div>
    </div>

    <!-- Filtre -->
    <div style="display:flex;gap:6px;margin-bottom:1rem;flex-wrap:wrap">
      <button
        class="filter-pill"
        :class="{ active: filterStatus === '' }"
        style="--pill-color:#64748b"
        @click="filterStatus = ''"
      >
        <i class="bi bi-list"></i> Tümü
        <span class="pill-count">{{ orders.length }}</span>
      </button>
      <button
        v-for="(cfg, key) in statusConfig"
        :key="key"
        class="filter-pill"
        :class="{ active: filterStatus === key }"
        :style="`--pill-color:${cfg.color}`"
        @click="filterStatus = key"
      >
        <i :class="`bi ${cfg.icon}`"></i> {{ cfg.label }}
        <span class="pill-count">{{ orders.filter(o => o.status === key).length }}</span>
      </button>
    </div>

    <!-- Tablo -->
    <div class="admin-card">
      <div v-if="loading" style="padding:3rem;text-align:center">
        <span class="admin-spinner" style="width:28px;height:28px"></span>
      </div>
      <div v-else-if="!filteredOrders.length" style="padding:3.5rem;text-align:center;color:#94a3b8">
        <i class="bi bi-inbox" style="font-size:2.5rem;display:block;margin-bottom:10px;opacity:.4"></i>
        <div style="font-size:0.9rem">İş emri bulunamadı</div>
      </div>
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>İş Emri No</th>
            <th>Ürün</th>
            <th>Kategori</th>
            <th>İlerleme</th>
            <th>Öncelik</th>
            <th>Atanan</th>
            <th>Termin</th>
            <th>Durum</th>
            <th style="text-align:right">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="order in filteredOrders"
            :key="order.id"
            class="table-row-link"
            @click="router.push(`/admin/uretim/${order.id}`)"
          >
            <td>
              <span style="font-family:monospace;font-size:0.82rem;font-weight:700;color:#6366f1">
                {{ order.orderNo }}
              </span>
            </td>
            <td>
              <div style="font-weight:600;font-size:0.88rem;color:#1e293b">{{ order.productName }}</div>
              <div v-if="order.productCode" style="font-size:0.74rem;color:#94a3b8">{{ order.productCode }}</div>
            </td>
            <td>
              <span v-if="order.category" style="font-size:0.8rem;color:#64748b;background:#f1f5f9;padding:2px 8px;border-radius:6px">
                {{ order.category }}
              </span>
              <span v-else style="color:#cbd5e1;font-size:0.8rem">—</span>
            </td>
            <td style="min-width:100px">
              <div style="display:flex;align-items:center;gap:8px">
                <div style="flex:1;height:5px;background:#e2e8f0;border-radius:99px;overflow:hidden;min-width:50px">
                  <div
                    style="height:100%;background:linear-gradient(90deg,#3b82f6,#6366f1);border-radius:99px"
                    :style="{ width: `${Math.min(100, ((order.completedQty || 0) / order.quantity) * 100)}%` }"
                  ></div>
                </div>
                <span style="font-size:0.78rem;color:#64748b;white-space:nowrap">{{ order.completedQty || 0 }}/{{ order.quantity }}</span>
              </div>
            </td>
            <td>
              <span
                style="font-size:0.78rem;font-weight:600;padding:2px 8px;border-radius:6px"
                :style="{ color: priorityConfig[order.priority]?.color }"
              >
                {{ priorityConfig[order.priority]?.label || order.priority }}
              </span>
            </td>
            <td style="font-size:0.85rem;color:#475569">{{ order.assignedName || '—' }}</td>
            <td style="font-size:0.82rem;color:#64748b;white-space:nowrap">
              {{ order.dueDate ? new Date(order.dueDate).toLocaleDateString('tr-TR') : '—' }}
            </td>
            <td>
              <span
                class="status-badge"
                :style="{ background: statusConfig[order.status]?.bg, color: statusConfig[order.status]?.color }"
              >
                <i :class="`bi ${statusConfig[order.status]?.icon}`"></i>
                {{ statusConfig[order.status]?.label }}
              </span>
            </td>
            <td style="text-align:right" @click.stop>
              <div style="display:flex;gap:4px;justify-content:flex-end">
                <NuxtLink
                  :to="`/admin/uretim/${order.id}`"
                  class="btn-admin-icon"
                  style="color:#6366f1"
                  title="Detay"
                >
                  <i class="bi bi-eye"></i>
                </NuxtLink>
                <button class="btn-admin-icon danger" title="Sil" @click="(e) => deleteOrder(e, order)">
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
.stat-card {
  padding: 1rem 1.25rem;
  text-align: center;
}
.stat-num {
  font-size: 1.7rem;
  font-weight: 800;
  color: #1e293b;
  line-height: 1;
}
.stat-label {
  font-size: 0.75rem;
  color: #94a3b8;
  margin-top: 4px;
}
.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  border-radius: 20px;
  border: 1.5px solid #e2e8f0;
  background: #fff;
  font-size: 0.8rem;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s;
}
.filter-pill:hover {
  border-color: var(--pill-color);
  color: var(--pill-color);
}
.filter-pill.active {
  background: var(--pill-color);
  border-color: var(--pill-color);
  color: #fff;
}
.filter-pill.active .pill-count {
  background: rgba(255,255,255,0.25);
  color: #fff;
}
.pill-count {
  background: #f1f5f9;
  color: #64748b;
  font-size: 0.72rem;
  font-weight:700;
  padding: 1px 6px;
  border-radius: 20px;
  min-width: 18px;
  text-align: center;
}
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}
.table-row-link {
  cursor: pointer;
  transition: background 0.12s;
}
.table-row-link:hover {
  background: #f8fafc;
}
</style>
