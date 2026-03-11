<script setup lang="ts">
definePageMeta({ layout: false })

const { token, isAuthenticated, login, logout, authFetch, restoreToken } = useAdminAuth()

if (import.meta.client) restoreToken()

const userId = ref('')
const userInfo = ref<any>(null)
const orders = ref<any[]>([])
const loading = ref(false)
const loginForm = reactive({ email: '', password: '' })
const loginError = ref('')
const loginLoading = ref(false)
const selectedOrder = ref<any>(null)
const updatingId = ref('')

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: string; next?: string; nextLabel?: string }> = {
  beklemede:      { label: 'Beklemede',       color: '#f59e0b', bg: '#fffbeb', icon: 'bi-clock',          next: 'uretimde',       nextLabel: 'Üretime Başla' },
  uretimde:       { label: 'Üretimde',        color: '#3b82f6', bg: '#eff6ff', icon: 'bi-gear-fill',      next: 'kalite_kontrol', nextLabel: 'Kaliteye Gönder' },
  kalite_kontrol: { label: 'Kalite Kontrol',  color: '#8b5cf6', bg: '#f5f3ff', icon: 'bi-check2-circle',  next: 'tamamlandi',     nextLabel: 'Tamamlandı' },
  tamamlandi:     { label: 'Tamamlandı',      color: '#10b981', bg: '#f0fdf4', icon: 'bi-check-circle-fill' },
  iptal:          { label: 'İptal',           color: '#ef4444', bg: '#fef2f2', icon: 'bi-x-circle-fill' },
}

const doLogin = async () => {
  loginLoading.value = true
  loginError.value = ''
  try {
    const res = await authFetch('/auth/login', {
      method: 'POST',
      body: { email: loginForm.email, password: loginForm.password },
    }) as any
    userInfo.value = res.user
    userId.value = res.user.id
    await loadOrders()
  } catch (e: any) {
    loginError.value = 'Geçersiz e-posta veya şifre'
  } finally {
    loginLoading.value = false
  }
}

const loadOrders = async () => {
  loading.value = true
  try {
    const all = await authFetch(`/production`) as any[]
    orders.value = userId.value
      ? all.filter(o => o.assignedTo === userId.value || !o.assignedTo)
      : all
  } finally { loading.value = false }
}

const advanceStatus = async (order: any) => {
  const cfg = statusConfig[order.status]
  if (!cfg?.next) return
  updatingId.value = order.id
  try {
    await authFetch(`/production/${order.id}`, { method: 'PUT', body: { status: cfg.next } })
    await loadOrders()
    if (selectedOrder.value?.id === order.id) {
      selectedOrder.value = orders.value.find(o => o.id === order.id)
    }
  } finally { updatingId.value = '' }
}

const activeOrders = computed(() => orders.value.filter(o => o.status !== 'tamamlandi' && o.status !== 'iptal'))
const doneOrders = computed(() => orders.value.filter(o => o.status === 'tamamlandi'))
</script>

<template>
  <div style="min-height:100vh;background:#f0f2f5;font-family:inherit">
    <!-- Login -->
    <div v-if="!token" style="display:flex;align-items:center;justify-content:center;min-height:100vh;padding:1rem">
      <div style="background:#fff;border-radius:16px;padding:2rem;width:100%;max-width:380px;box-shadow:0 4px 24px rgba(0,0,0,0.08)">
        <div style="text-align:center;margin-bottom:1.5rem">
          <img src="/ramscarlogo.png" alt="Ramscar" style="height:40px;object-fit:contain;margin-bottom:1rem" />
          <h2 style="font-size:1.1rem;font-weight:700;color:#1e293b;margin:0">Üretim Paneli</h2>
          <p style="font-size:0.82rem;color:#94a3b8;margin:4px 0 0">Lütfen giriş yapın</p>
        </div>
        <div style="margin-bottom:0.75rem">
          <label class="admin-form-label">E-posta</label>
          <input v-model="loginForm.email" class="admin-input" type="email" placeholder="uretim@ramscar.com" @keyup.enter="doLogin" />
        </div>
        <div style="margin-bottom:1rem">
          <label class="admin-form-label">Şifre</label>
          <input v-model="loginForm.password" class="admin-input" type="password" @keyup.enter="doLogin" />
        </div>
        <div v-if="loginError" style="color:#dc2626;font-size:0.82rem;margin-bottom:0.75rem">{{ loginError }}</div>
        <button class="btn-admin btn-admin-primary w-100" style="width:100%;justify-content:center" :disabled="loginLoading" @click="doLogin">
          <span v-if="loginLoading" class="admin-spinner" style="width:14px;height:14px"></span>
          <span v-else>Giriş Yap</span>
        </button>
      </div>
    </div>

    <!-- Panel -->
    <div v-else>
      <!-- Top bar -->
      <div style="background:#fff;border-bottom:1px solid #e5e7eb;padding:0 1.5rem;height:56px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:50">
        <div style="display:flex;align-items:center;gap:12px">
          <img src="/ramscarlogo.png" alt="Ramscar" style="height:28px;object-fit:contain" />
          <span style="font-weight:700;font-size:0.9rem;color:#1e293b">Üretim Paneli</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:0.82rem;color:#64748b">{{ userInfo?.name || 'Kullanıcı' }}</span>
          <button class="btn-admin btn-admin-outline btn-admin-sm" @click="logout">
            <i class="bi bi-box-arrow-right"></i> Çıkış
          </button>
        </div>
      </div>

      <div style="padding:1.5rem;max-width:1200px;margin:0 auto">
        <!-- Aktif İş Emirleri -->
        <h5 style="font-weight:700;margin:0 0 1rem;font-size:0.95rem;color:#1e293b">
          <i class="bi bi-gear-fill" style="color:#3b82f6;margin-right:6px"></i>Aktif İş Emirleri
          <span style="font-size:0.78rem;color:#94a3b8;font-weight:500;margin-left:8px">{{ activeOrders.length }} emir</span>
        </h5>

        <div v-if="loading" style="text-align:center;padding:3rem;color:#94a3b8">
          <span class="admin-spinner" style="width:28px;height:28px"></span>
        </div>
        <div v-else-if="!activeOrders.length" style="text-align:center;padding:3rem;background:#fff;border-radius:12px;color:#94a3b8">
          <i class="bi bi-inbox" style="font-size:2.5rem;display:block;margin-bottom:8px"></i>
          Atanmış iş emri yok
        </div>

        <div v-else style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:1rem;margin-bottom:2rem">
          <div
            v-for="order in activeOrders"
            :key="order.id"
            style="background:#fff;border-radius:14px;padding:1.25rem;border:1.5px solid #e5e7eb;cursor:pointer;transition:border-color 0.15s,box-shadow 0.15s"
            :style="selectedOrder?.id === order.id ? 'border-color:#c1121f;box-shadow:0 0 0 3px rgba(193,18,31,0.08)' : ''"
            @click="selectedOrder = selectedOrder?.id === order.id ? null : order"
          >
            <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:0.75rem">
              <div>
                <div style="font-family:monospace;font-size:0.78rem;color:#6366f1;font-weight:600">{{ order.orderNo }}</div>
                <div style="font-weight:700;font-size:0.95rem;color:#1e293b;margin-top:2px">{{ order.productName }}</div>
                <div v-if="order.productCode" style="font-size:0.78rem;color:#94a3b8">{{ order.productCode }}</div>
              </div>
              <span
                style="padding:4px 10px;border-radius:20px;font-size:0.75rem;font-weight:600;flex-shrink:0"
                :style="{ background: statusConfig[order.status]?.bg, color: statusConfig[order.status]?.color }"
              >
                <i :class="`bi ${statusConfig[order.status]?.icon}`" style="margin-right:3px"></i>
                {{ statusConfig[order.status]?.label }}
              </span>
            </div>

            <div style="display:flex;gap:16px;font-size:0.82rem;color:#64748b;margin-bottom:0.85rem">
              <span><i class="bi bi-boxes" style="margin-right:3px"></i>{{ order.quantity }} adet</span>
              <span v-if="order.dueDate"><i class="bi bi-calendar3" style="margin-right:3px"></i>{{ new Date(order.dueDate).toLocaleDateString('tr-TR') }}</span>
            </div>

            <div v-if="order.notes" style="font-size:0.8rem;color:#64748b;background:#f8fafc;border-radius:8px;padding:8px 10px;margin-bottom:0.85rem">
              {{ order.notes }}
            </div>

            <button
              v-if="statusConfig[order.status]?.next"
              class="btn-admin btn-admin-primary"
              style="width:100%;justify-content:center"
              :disabled="updatingId === order.id"
              @click.stop="advanceStatus(order)"
            >
              <span v-if="updatingId === order.id" class="admin-spinner" style="width:14px;height:14px"></span>
              <template v-else>
                <i class="bi bi-arrow-right-circle-fill"></i>
                {{ statusConfig[order.status]?.nextLabel }}
              </template>
            </button>
          </div>
        </div>

        <!-- Tamamlananlar -->
        <div v-if="doneOrders.length">
          <h5 style="font-weight:700;margin:0 0 0.75rem;font-size:0.95rem;color:#94a3b8">
            <i class="bi bi-check-circle-fill" style="color:#10b981;margin-right:6px"></i>Tamamlananlar
            <span style="font-size:0.78rem;font-weight:500;margin-left:6px">{{ doneOrders.length }}</span>
          </h5>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:0.75rem">
            <div
              v-for="order in doneOrders.slice(0, 6)"
              :key="order.id"
              style="background:#fff;border-radius:12px;padding:1rem;border:1px solid #e5e7eb;opacity:0.75"
            >
              <div style="display:flex;justify-content:space-between;align-items:center">
                <div>
                  <div style="font-family:monospace;font-size:0.75rem;color:#94a3b8">{{ order.orderNo }}</div>
                  <div style="font-weight:600;font-size:0.88rem;color:#374151">{{ order.productName }}</div>
                </div>
                <i class="bi bi-check-circle-fill" style="color:#10b981;font-size:1.1rem"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
@import '/assets/scss/admin.scss';
</style>
