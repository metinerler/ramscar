<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { confirm } = useConfirm()
const route = useRoute()
const router = useRouter()

const order = ref<any>(null)
const users = ref<any[]>([])
const loading = ref(true)
const saving = ref(false)

const statusNote = ref('')
const newStatus = ref('')
const newCompletedQty = ref(0)
const newAssignedTo = ref('')

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  beklemede:      { label: 'Beklemede',      color: '#f59e0b', bg: '#fffbeb', icon: 'bi-clock' },
  uretimde:       { label: 'Üretimde',       color: '#3b82f6', bg: '#eff6ff', icon: 'bi-gear-fill' },
  kalite_kontrol: { label: 'Kalite Kontrol', color: '#8b5cf6', bg: '#f5f3ff', icon: 'bi-check2-circle' },
  tamamlandi:     { label: 'Tamamlandı',     color: '#10b981', bg: '#f0fdf4', icon: 'bi-check-circle-fill' },
  iptal:          { label: 'İptal',          color: '#ef4444', bg: '#fef2f2', icon: 'bi-x-circle-fill' },
}

const priorityConfig: Record<string, { label: string; color: string; bg: string }> = {
  low:    { label: 'Düşük',  color: '#64748b', bg: '#f8fafc' },
  normal: { label: 'Normal', color: '#475569', bg: '#f1f5f9' },
  high:   { label: 'Yüksek', color: '#d97706', bg: '#fffbeb' },
  urgent: { label: 'Acil',   color: '#ef4444', bg: '#fef2f2' },
}

const productionUsers = computed(() =>
  users.value.filter(u => u.role === 'production' || u.role === 'admin')
)
const assignedToOptions = computed(() => [
  { value: '', label: '— Seçiniz —' },
  ...productionUsers.value.map(u => ({ value: String(u.id), label: u.name }))
])
const statusOptions = computed(() =>
  Object.entries(statusConfig).map(([value, cfg]) => ({ value, label: cfg.label }))
)

const statusHistory = computed(() => {
  try { return JSON.parse(order.value?.statusHistory || '[]') } catch { return [] }
})

const progressPct = computed(() => {
  if (!order.value) return 0
  return Math.min(100, Math.round(((order.value.completedQty || 0) / order.value.quantity) * 100))
})

const load = async () => {
  loading.value = true
  try {
    const [o, u] = await Promise.all([
      authFetch(`/production/${route.params.id}`),
      authFetch('/users'),
    ])
    order.value = o
    users.value = u as any[]
    newStatus.value = o.status
    newAssignedTo.value = String(o.assignedTo || '')
    newCompletedQty.value = o.completedQty || 0
  } finally {
    loading.value = false
  }
}

const updateOrder = async () => {
  saving.value = true
  try {
    const user = users.value.find(u => String(u.id) === newAssignedTo.value)
    await authFetch(`/production/${order.value.id}`, {
      method: 'PUT',
      body: {
        status: newStatus.value,
        completedQty: newCompletedQty.value,
        assignedTo: newAssignedTo.value,
        assignedName: user?.name || order.value.assignedName,
        workerNote: statusNote.value,
      },
    })
    toast.success('İş emri güncellendi')
    statusNote.value = ''
    await load()
  } catch {
    toast.danger('Hata', 'Güncelleme başarısız')
  } finally {
    saving.value = false
  }
}

const deleteOrder = async () => {
  const ok = await confirm({
    title: `"${order.value.orderNo}" iş emrini sil?`,
    message: 'Bu işlem geri alınamaz.',
    type: 'danger',
    confirmText: 'Evet, sil',
  })
  if (!ok) return
  await authFetch(`/production/${order.value.id}`, { method: 'DELETE' })
  toast.success('İş emri silindi')
  router.push('/admin/uretim')
}

const formatDate = (d: string) =>
  d ? new Date(d).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' }) : '—'

const formatDateTime = (d: string) =>
  d ? new Date(d).toLocaleString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'

await load()
</script>

<template>
  <div v-if="loading" style="padding:4rem;text-align:center">
    <span class="admin-spinner" style="width:32px;height:32px"></span>
  </div>

  <div v-else-if="order">
    <!-- Breadcrumb + Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem;flex-wrap:wrap;gap:10px">
      <div style="display:flex;align-items:center;gap:10px">
        <NuxtLink to="/admin/uretim" style="color:#94a3b8;text-decoration:none;font-size:0.82rem;display:flex;align-items:center;gap:4px;white-space:nowrap">
          <i class="bi bi-arrow-left"></i> Üretim Yönetimi
        </NuxtLink>
        <span style="color:#e2e8f0">/</span>
        <span style="font-family:monospace;font-weight:700;font-size:0.9rem;color:#6366f1">{{ order.orderNo }}</span>
        <span
          style="padding:3px 12px;border-radius:20px;font-size:0.75rem;font-weight:600;display:inline-flex;align-items:center;gap:4px"
          :style="{ background: statusConfig[order.status]?.bg, color: statusConfig[order.status]?.color }"
        >
          <i :class="`bi ${statusConfig[order.status]?.icon}`"></i>
          {{ statusConfig[order.status]?.label }}
        </span>
      </div>
      <button class="btn-admin btn-admin-danger" style="font-size:0.8rem" @click="deleteOrder">
        <i class="bi bi-trash"></i> Sil
      </button>
    </div>

    <div class="row g-3">
      <!-- Left -->
      <div class="col-md-8">

        <!-- Ürün Bilgileri -->
        <div class="admin-card" style="padding:1.5rem;margin-bottom:1rem">
          <div class="det-section-header">
            <div class="det-icon" style="background:#eff6ff"><i class="bi bi-box" style="color:#3b82f6"></i></div>
            <div class="det-section-title">Ürün Bilgileri</div>
          </div>
          <div class="row g-3">
            <div class="col-sm-6 col-md-4">
              <div class="det-label">Ürün Adı</div>
              <div class="det-value">{{ order.productName }}</div>
            </div>
            <div class="col-sm-6 col-md-3">
              <div class="det-label">Ürün Kodu</div>
              <div class="det-value">{{ order.productCode || '—' }}</div>
            </div>
            <div class="col-sm-6 col-md-3">
              <div class="det-label">Kategori</div>
              <div class="det-value">{{ order.category || '—' }}</div>
            </div>
            <div class="col-sm-6 col-md-2">
              <div class="det-label">Öncelik</div>
              <div>
                <span
                  style="padding:3px 10px;border-radius:20px;font-size:0.78rem;font-weight:600"
                  :style="{ background: priorityConfig[order.priority]?.bg, color: priorityConfig[order.priority]?.color }"
                >
                  {{ priorityConfig[order.priority]?.label || order.priority }}
                </span>
              </div>
            </div>
            <div class="col-sm-6 col-md-4">
              <div class="det-label">Atanan Kişi</div>
              <div class="det-value">{{ order.assignedName || '—' }}</div>
            </div>
            <div class="col-sm-6 col-md-4">
              <div class="det-label">Termin Tarihi</div>
              <div class="det-value">{{ formatDate(order.dueDate) }}</div>
            </div>
            <div class="col-sm-6 col-md-4">
              <div class="det-label">Oluşturulma</div>
              <div class="det-value">{{ formatDate(order.createdAt) }}</div>
            </div>
            <div v-if="order.notes" class="col-12">
              <div class="det-label">Üretim Notu</div>
              <div style="background:#f8fafc;padding:10px 14px;border-radius:8px;font-size:0.85rem;color:#475569;border:1px solid #e2e8f0;margin-top:4px">
                {{ order.notes }}
              </div>
            </div>
          </div>
        </div>

        <!-- İlerleme -->
        <div class="admin-card" style="padding:1.5rem;margin-bottom:1rem">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div style="font-size:0.875rem;font-weight:700;color:#1e293b;display:flex;align-items:center;gap:8px">
              <i class="bi bi-bar-chart-line" style="color:#3b82f6"></i>
              Üretim İlerlemesi
            </div>
            <div style="font-size:0.875rem;font-weight:700;color:#3b82f6">
              {{ order.completedQty || 0 }} / {{ order.quantity }} adet
            </div>
          </div>
          <div style="height:10px;background:#e2e8f0;border-radius:99px;overflow:hidden">
            <div
              style="height:100%;border-radius:99px;background:linear-gradient(90deg,#3b82f6,#6366f1);transition:width .4s"
              :style="{ width: `${progressPct}%` }"
            ></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:6px">
            <div style="font-size:0.75rem;color:#94a3b8">{{ progressPct }}% tamamlandı</div>
            <div v-if="progressPct === 100" style="font-size:0.75rem;color:#10b981;font-weight:600">
              <i class="bi bi-check-circle-fill"></i> Tamamlandı
            </div>
          </div>
        </div>

        <!-- Durum Geçmişi -->
        <div class="admin-card" style="padding:1.5rem">
          <div class="det-section-header">
            <div class="det-icon" style="background:#f5f3ff"><i class="bi bi-clock-history" style="color:#8b5cf6"></i></div>
            <div class="det-section-title">Durum Geçmişi</div>
          </div>
          <div v-if="!statusHistory.length" style="color:#94a3b8;font-size:0.85rem;padding:0.5rem 0">
            Henüz kayıt yok
          </div>
          <div v-else>
            <div
              v-for="(h, i) in [...statusHistory].reverse()"
              :key="i"
              class="timeline-row"
            >
              <div class="timeline-dot-col">
                <div
                  class="timeline-dot"
                  :style="{ background: statusConfig[h.status]?.bg || '#f1f5f9', color: statusConfig[h.status]?.color || '#64748b' }"
                >
                  <i :class="`bi ${statusConfig[h.status]?.icon || 'bi-circle'}`"></i>
                </div>
                <div v-if="i < statusHistory.length - 1" class="timeline-line"></div>
              </div>
              <div class="timeline-content">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <span style="font-size:0.85rem;font-weight:600" :style="{ color: statusConfig[h.status]?.color || '#64748b' }">
                    {{ statusConfig[h.status]?.label || h.status }}
                  </span>
                  <span style="font-size:0.75rem;color:#94a3b8">{{ formatDateTime(h.date) }}</span>
                </div>
                <div v-if="h.note" style="font-size:0.8rem;color:#475569;margin-top:4px">{{ h.note }}</div>
                <div v-if="h.user" style="font-size:0.75rem;color:#94a3b8;margin-top:2px">
                  <i class="bi bi-person" style="margin-right:2px"></i>{{ h.user }}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Right -->
      <div class="col-md-4">

        <!-- Güncelle -->
        <div class="admin-card" style="padding:1.5rem;margin-bottom:1rem">
          <div class="det-section-header">
            <div class="det-icon" style="background:#f0fdf4"><i class="bi bi-pencil-square" style="color:#16a34a"></i></div>
            <div class="det-section-title">Güncelle</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <label class="admin-form-label">Durum</label>
              <AdminSelect v-model="newStatus" :options="statusOptions" />
            </div>
            <div>
              <label class="admin-form-label">Tamamlanan Adet</label>
              <input
                v-model.number="newCompletedQty"
                class="admin-input"
                type="number"
                :min="0"
                :max="order.quantity"
              />
            </div>
            <div>
              <label class="admin-form-label">Atanan Kişi</label>
              <AdminSelect v-model="newAssignedTo" :options="assignedToOptions" />
            </div>
            <div>
              <label class="admin-form-label">Not (opsiyonel)</label>
              <textarea v-model="statusNote" class="admin-textarea" rows="2" placeholder="Durum notu, açıklama..."></textarea>
            </div>
            <button class="btn-admin btn-admin-primary" style="width:100%;justify-content:center" :disabled="saving" @click="updateOrder">
              <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
              <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
            </button>
          </div>
        </div>

        <!-- Sipariş özeti -->
        <div class="admin-card" style="padding:1.5rem">
          <div class="det-section-header">
            <div class="det-icon" style="background:#f8fafc"><i class="bi bi-info-circle" style="color:#64748b"></i></div>
            <div class="det-section-title">Özet</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div class="summary-row">
              <span class="summary-label">İş Emri No</span>
              <span style="font-family:monospace;font-weight:700;font-size:0.82rem;color:#6366f1">{{ order.orderNo }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Toplam Adet</span>
              <span class="summary-val">{{ order.quantity }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Tamamlanan</span>
              <span class="summary-val">{{ order.completedQty || 0 }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Oluşturulma</span>
              <span class="summary-val" style="font-size:0.8rem">{{ formatDate(order.createdAt) }}</span>
            </div>
            <div class="summary-row">
              <span class="summary-label">Son Güncelleme</span>
              <span class="summary-val" style="font-size:0.8rem">{{ formatDate(order.updatedAt) }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>

  <div v-else style="padding:4rem;text-align:center;color:#94a3b8">
    İş emri bulunamadı.
    <NuxtLink to="/admin/uretim" style="display:block;margin-top:12px;color:#6366f1">← Geri dön</NuxtLink>
  </div>
</template>

<style scoped>
.det-section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 1.25rem;
}
.det-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  flex-shrink: 0;
}
.det-section-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: #1e293b;
}
.det-label {
  font-size: 0.7rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}
.det-value {
  font-weight: 600;
  font-size: 0.88rem;
  color: #1e293b;
}
.timeline-row {
  display: flex;
  gap: 14px;
}
.timeline-dot-col {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.timeline-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  flex-shrink: 0;
}
.timeline-line {
  width: 2px;
  flex: 1;
  min-height: 16px;
  background: #e2e8f0;
  margin: 4px 0;
}
.timeline-content {
  padding-top: 5px;
  padding-bottom: 18px;
  flex: 1;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 0.85rem;
}
.summary-row:last-child {
  border-bottom: none;
}
.summary-label {
  color: #94a3b8;
  font-size: 0.8rem;
}
.summary-val {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.85rem;
}
</style>
