<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: counts, pending } = await useAsyncData('admin-counts', async () => {
  const [blog, services, products] = await Promise.allSettled([
    $fetch<any[]>(`${apiBase}/blog`),
    $fetch<any[]>(`${apiBase}/services`),
    $fetch<any[]>(`${apiBase}/products`),
  ])
  return {
    blog:     blog.status === 'fulfilled' ? blog.value.length : 0,
    services: services.status === 'fulfilled' ? services.value.length : 0,
    products: products.status === 'fulfilled' ? products.value.length : 0,
  }
})

const { data: prodStats } = await useAsyncData('prod-stats', () =>
  authFetch('/production/stats').catch(() => ({ total: 0, beklemede: 0, uretimde: 0, kalite_kontrol: 0, tamamlandi: 0 }))
)

const { data: recentOrders } = await useAsyncData('prod-recent', () =>
  authFetch<any[]>('/production').catch(() => [])
)

const { data: contactsData } = await useAsyncData('admin-contacts', () =>
  authFetch<any[]>('/contacts').catch(() => [])
)

const { data: custStats } = await useAsyncData('cust-stats', () =>
  authFetch<any>('/customers/stats').catch(() => ({ total: 0, active: 0, totalDebt: 0, totalPaid: 0, balance: 0 }))
)

const fmt = (n: number) => (n ?? 0).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + ' ₺'

const recentContacts = computed(() => (contactsData.value ?? []).slice(0, 5))
const urgentOrders = computed(() =>
  (recentOrders.value ?? []).filter(o => o.status !== 'tamamlandi' && o.status !== 'iptal').slice(0, 5)
)

const stats = computed(() => [
  { label: 'Blog Yazıları',      value: counts.value?.blog ?? 0,      icon: 'bi bi-file-text-fill',  color: '#6366f1', to: '/admin/blog' },
  { label: 'Hizmetler',         value: counts.value?.services ?? 0,  icon: 'bi bi-briefcase-fill',  color: '#3b82f6', to: '/admin/services' },
  { label: 'Ürünler',           value: counts.value?.products ?? 0,  icon: 'bi bi-box-seam-fill',   color: '#10b981', to: '/admin/products' },
  { label: 'İletişim Formları', value: (contactsData.value ?? []).length, icon: 'bi bi-envelope-fill', color: '#f59e0b', to: '/admin/contacts' },
])

const prodStatCards = computed(() => [
  { label: 'Toplam Emir',    value: (prodStats.value as any)?.total ?? 0,          color: '#64748b', icon: 'bi-clipboard-list-fill' },
  { label: 'Beklemede',     value: (prodStats.value as any)?.beklemede ?? 0,       color: '#f59e0b', icon: 'bi-clock-fill' },
  { label: 'Üretimde',      value: (prodStats.value as any)?.uretimde ?? 0,        color: '#3b82f6', icon: 'bi-gear-fill' },
  { label: 'Kalite K.',     value: (prodStats.value as any)?.kalite_kontrol ?? 0,  color: '#8b5cf6', icon: 'bi-check2-circle' },
  { label: 'Tamamlandı',   value: (prodStats.value as any)?.tamamlandi ?? 0,      color: '#10b981', icon: 'bi-check-circle-fill' },
])

const statusBadge: Record<string, { label: string; color: string; bg: string }> = {
  beklemede:      { label: 'Beklemede',      color: '#f59e0b', bg: '#fffbeb' },
  uretimde:       { label: 'Üretimde',       color: '#3b82f6', bg: '#eff6ff' },
  kalite_kontrol: { label: 'Kalite Kontrol', color: '#8b5cf6', bg: '#f5f3ff' },
  tamamlandi:     { label: 'Tamamlandı',     color: '#10b981', bg: '#f0fdf4' },
  iptal:          { label: 'İptal',          color: '#ef4444', bg: '#fef2f2' },
}

const quickLinks = [
  { to: '/admin/anasayfa',     icon: 'bi-house-fill',             label: 'Anasayfa',     color: '#c1121f' },
  { to: '/admin/uretim',       icon: 'bi-gear-fill',              label: 'Üretim',       color: '#3b82f6' },
  { to: '/admin/musteriler',   icon: 'bi-people-fill',            label: 'Müşteriler',   color: '#c1121f' },
  { to: '/admin/products',     icon: 'bi-box-seam-fill',          label: 'Ürünler',      color: '#10b981' },
  { to: '/admin/blog',         icon: 'bi-file-earmark-text-fill', label: 'Blog',         color: '#6366f1' },
  { to: '/admin/services',     icon: 'bi-briefcase-fill',         label: 'Hizmetler',    color: '#0ea5e9' },
  { to: '/admin/contacts',     icon: 'bi-envelope-fill',          label: 'Formlar',      color: '#f59e0b' },
  { to: '/admin/kullanicilar', icon: 'bi-people-fill',            label: 'Kullanıcılar', color: '#8b5cf6' },
  { to: '/admin/settings',     icon: 'bi-gear-wide-connected',    label: 'Ayarlar',      color: '#64748b' },
]
</script>

<template>
  <div>
    <!-- Site İstatistikleri -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.25rem">
      <NuxtLink
        v-for="stat in stats"
        :key="stat.label"
        :to="stat.to"
        class="dash-stat-card"
        :style="`--c:${stat.color}`"
      >
        <div class="dash-stat-icon" :style="{ background: stat.color+'15', color: stat.color }">
          <i :class="stat.icon"></i>
        </div>
        <div>
          <div class="dash-stat-value">{{ pending ? '—' : stat.value }}</div>
          <div class="dash-stat-label">{{ stat.label }}</div>
        </div>
      </NuxtLink>
    </div>

    <!-- Cari Özet -->
    <div class="dash-card" style="margin-bottom:1.25rem">
      <div class="dash-card-header">
        <span class="dash-card-dot" style="background:#c1121f"></span>
        <span class="dash-card-title">Cari Durum</span>
        <NuxtLink to="/admin/musteriler" class="btn-admin btn-admin-outline btn-admin-sm" style="margin-left:auto">
          <i class="bi bi-arrow-right"></i> Müşteriler
        </NuxtLink>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr)">
        <div class="dash-prod-cell">
          <i class="bi bi-people-fill" style="color:#64748b;font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value">{{ (custStats as any)?.total ?? 0 }}</div>
          <div class="dash-stat-label">Müşteri</div>
        </div>
        <div class="dash-prod-cell">
          <i class="bi bi-person-check-fill" style="color:#3b82f6;font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value">{{ (custStats as any)?.active ?? 0 }}</div>
          <div class="dash-stat-label">Aktif</div>
        </div>
        <div class="dash-prod-cell">
          <i class="bi bi-arrow-up-circle-fill" style="color:#ef4444;font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value" style="font-size:1rem">{{ fmt((custStats as any)?.totalDebt ?? 0) }}</div>
          <div class="dash-stat-label">Toplam Borç</div>
        </div>
        <div class="dash-prod-cell">
          <i class="bi bi-arrow-down-circle-fill" style="color:#10b981;font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value" style="font-size:1rem">{{ fmt((custStats as any)?.totalPaid ?? 0) }}</div>
          <div class="dash-stat-label">Tahsilat</div>
        </div>
        <div class="dash-prod-cell">
          <i class="bi bi-wallet2" style="color:#f59e0b;font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value" style="font-size:1rem" :style="((custStats as any)?.balance ?? 0) > 0 ? 'color:#f59e0b' : 'color:#10b981'">
            {{ fmt((custStats as any)?.balance ?? 0) }}
          </div>
          <div class="dash-stat-label">Net Bakiye</div>
        </div>
      </div>
    </div>

    <!-- Üretim Durumu -->
    <div class="dash-card" style="margin-bottom:1.25rem">
      <div class="dash-card-header">
        <span class="dash-card-dot"></span>
        <span class="dash-card-title">Üretim Durumu</span>
        <NuxtLink to="/admin/uretim" class="btn-admin btn-admin-outline btn-admin-sm" style="margin-left:auto">
          <i class="bi bi-arrow-right"></i> Üretim Paneli
        </NuxtLink>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr)">
        <div v-for="s in prodStatCards" :key="s.label" class="dash-prod-cell">
          <i :class="`bi ${s.icon}`" :style="{ color: s.color }" style="font-size:1.25rem;display:block;margin-bottom:4px"></i>
          <div class="dash-stat-value">{{ s.value }}</div>
          <div class="dash-stat-label">{{ s.label }}</div>
        </div>
      </div>
      <div v-if="urgentOrders.length" style="border-top:1px solid #f1f5f9">
        <div v-for="order in urgentOrders" :key="order.id" class="dash-order-row">
          <span class="dash-order-no">{{ order.orderNo }}</span>
          <span class="dash-order-name">{{ order.productName }}</span>
          <span style="font-size:0.78rem;color:#94a3b8">{{ order.quantity }} adet</span>
          <span class="dash-badge" :style="{ background: statusBadge[order.status]?.bg, color: statusBadge[order.status]?.color }">
            {{ statusBadge[order.status]?.label }}
          </span>
        </div>
      </div>
      <div v-else style="padding:1.25rem;text-align:center;color:#94a3b8;font-size:0.84rem">
        <i class="bi bi-check-circle" style="margin-right:6px"></i>Aktif üretim emri yok
      </div>
    </div>

    <div style="display:grid;grid-template-columns:3fr 2fr;gap:1.25rem">
      <!-- Hızlı Erişim -->
      <div class="dash-card">
        <div class="dash-card-header">
          <span class="dash-card-dot"></span>
          <span class="dash-card-title">Hızlı Erişim</span>
        </div>
        <div style="padding:1rem;display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem">
          <NuxtLink
            v-for="link in quickLinks"
            :key="link.to"
            :to="link.to"
            class="dash-quick-link"
            :style="`--lc:${link.color}`"
          >
            <i :class="`bi ${link.icon}`" :style="{ color: link.color }" style="font-size:1.4rem"></i>
            <span>{{ link.label }}</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Son Formlar -->
      <div class="dash-card">
        <div class="dash-card-header">
          <span class="dash-card-dot"></span>
          <span class="dash-card-title">Son Formlar</span>
          <NuxtLink to="/admin/contacts" class="btn-admin btn-admin-outline btn-admin-sm" style="margin-left:auto">Tümü</NuxtLink>
        </div>
        <div v-if="!recentContacts.length" style="padding:2rem;text-align:center;color:#94a3b8;font-size:0.84rem">
          <i class="bi bi-inbox" style="font-size:1.5rem;display:block;margin-bottom:6px"></i>Henüz form yok
        </div>
        <div v-else>
          <div v-for="c in recentContacts" :key="c.id" class="dash-contact-row">
            <div class="dash-avatar">{{ c.name?.charAt(0)?.toUpperCase() }}</div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;font-size:0.84rem;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ c.name }}</div>
              <div style="font-size:0.75rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ c.email }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dash-stat-card {
  background: #fff;
  border-radius: 14px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1.5px solid #f1f5f9;
  text-decoration: none;
  transition: border-color 0.15s;
}
.dash-stat-card:hover { border-color: var(--c, #c1121f); }
.dash-stat-icon { width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0; }
.dash-stat-value { font-size:1.6rem;font-weight:800;line-height:1;color:#1e293b; }
.dash-stat-label { font-size:0.76rem;color:#94a3b8;margin-top:3px; }

.dash-card {
  background: #fff;
  border-radius: 14px;
  border: 1.5px solid #f1f5f9;
  overflow: hidden;
}
.dash-card-header {
  padding: 0.9rem 1.25rem;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  gap: 8px;
}
.dash-card-dot { width:8px;height:8px;border-radius:50%;background:#c1121f;flex-shrink:0; }
.dash-card-title { font-weight:700;font-size:0.92rem;color:#1e293b; }

.dash-prod-cell {
  padding: 1rem;
  text-align: center;
  border-right: 1px solid #f1f5f9;
}
.dash-prod-cell:last-child { border-right: none; }

.dash-order-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.65rem 1.25rem;
  border-bottom: 1px solid #f8fafc;
}
.dash-order-row:last-child { border-bottom: none; }
.dash-order-no { font-family:monospace;font-size:0.75rem;color:#6366f1;font-weight:600;flex-shrink:0; }
.dash-order-name { flex:1;font-weight:600;font-size:0.85rem;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis; }
.dash-badge { padding:3px 10px;border-radius:20px;font-size:0.72rem;font-weight:600;flex-shrink:0; }

.dash-quick-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 1rem 0.5rem;
  border-radius: 12px;
  background: #f8fafc;
  border: 1.5px solid #f1f5f9;
  text-decoration: none;
  transition: border-color 0.15s, background 0.15s;
  text-align: center;
}
.dash-quick-link:hover { border-color: var(--lc); background: #fff; }
.dash-quick-link span { font-size:0.75rem;font-weight:600;color:#374151; }

.dash-contact-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.7rem 1.25rem;
  border-bottom: 1px solid #f8fafc;
}
.dash-contact-row:last-child { border-bottom: none; }
.dash-avatar { width:32px;height:32px;border-radius:50%;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.8rem;color:#64748b;flex-shrink:0; }
</style>
