<template>
  <div class="admin-shell">
    <aside class="admin-sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <div class="sidebar-brand" v-if="!sidebarCollapsed">
          <img src="/ramscarlogo.png" alt="Ramscar" class="sidebar-logo-img" />
        </div>
        <img v-else src="/ramscarlogo.png" alt="Ramscar" class="sidebar-logo-collapsed" />
        <button class="sidebar-toggle" @click="sidebarCollapsed = !sidebarCollapsed">
          <i :class="sidebarCollapsed ? 'bi bi-chevron-right' : 'bi bi-chevron-left'"></i>
        </button>
      </div>

      <nav class="sidebar-nav">
        <NuxtLink to="/admin" class="nav-item" exact-active-class="active">
          <i class="bi bi-grid-1x2-fill"></i>
          <span v-if="!sidebarCollapsed">Kontrol Paneli</span>
        </NuxtLink>

        <div class="nav-section" v-if="!sidebarCollapsed">Sayfalar</div>
        <NuxtLink to="/admin/anasayfa" class="nav-item" active-class="active">
          <i class="bi bi-house-fill"></i>
          <span v-if="!sidebarCollapsed">Anasayfa</span>
        </NuxtLink>
        <NuxtLink to="/admin/services" class="nav-item" active-class="active">
          <i class="bi bi-briefcase-fill"></i>
          <span v-if="!sidebarCollapsed">Hizmetler</span>
        </NuxtLink>
        <NuxtLink to="/admin/products" class="nav-item" active-class="active">
          <i class="bi bi-box-seam-fill"></i>
          <span v-if="!sidebarCollapsed">Ürünlerimiz</span>
        </NuxtLink>
        <NuxtLink to="/admin/help" class="nav-item" active-class="active">
          <i class="bi bi-life-preserver"></i>
          <span v-if="!sidebarCollapsed">Yardım Merkezi</span>
        </NuxtLink>
        <NuxtLink to="/admin/hakkimizda" class="nav-item" active-class="active">
          <i class="bi bi-building"></i>
          <span v-if="!sidebarCollapsed">Hakkımızda</span>
        </NuxtLink>
        <NuxtLink to="/admin/blog" class="nav-item" active-class="active">
          <i class="bi bi-file-earmark-text-fill"></i>
          <span v-if="!sidebarCollapsed">Blog</span>
        </NuxtLink>
        <NuxtLink to="/admin/iletisim" class="nav-item" active-class="active">
          <i class="bi bi-telephone-fill"></i>
          <span v-if="!sidebarCollapsed">İletişim</span>
        </NuxtLink>
        <NuxtLink to="/admin/is-ortagi" class="nav-item" active-class="active">
          <i class="bi bi-people-fill"></i>
          <span v-if="!sidebarCollapsed">İş Ortağı Ol</span>
        </NuxtLink>

        <div class="nav-section" v-if="!sidebarCollapsed">Site Yönetimi</div>
        <NuxtLink to="/admin/header-footer" class="nav-item" active-class="active">
          <i class="bi bi-layout-text-window"></i>
          <span v-if="!sidebarCollapsed">Header & Footer</span>
        </NuxtLink>
        <NuxtLink to="/admin/settings" class="nav-item" active-class="active">
          <i class="bi bi-gear-fill"></i>
          <span v-if="!sidebarCollapsed">Genel Ayarlar</span>
        </NuxtLink>
        <NuxtLink to="/admin/faq" class="nav-item" active-class="active">
          <i class="bi bi-question-circle-fill"></i>
          <span v-if="!sidebarCollapsed">SSS</span>
        </NuxtLink>

        <div class="nav-section" v-if="!sidebarCollapsed">Üretim & Satış</div>
        <NuxtLink to="/admin/uretim" class="nav-item" active-class="active">
          <i class="bi bi-gear-fill"></i>
          <span v-if="!sidebarCollapsed">Üretim Yönetimi</span>
        </NuxtLink>
        <NuxtLink to="/admin/musteriler" class="nav-item" active-class="active">
          <i class="bi bi-people-fill"></i>
          <span v-if="!sidebarCollapsed">Müşteriler</span>
        </NuxtLink>
        <NuxtLink to="/admin/kullanicilar" class="nav-item" active-class="active">
          <i class="bi bi-person-gear"></i>
          <span v-if="!sidebarCollapsed">Kullanıcılar</span>
        </NuxtLink>
        <div class="nav-section" v-if="!sidebarCollapsed">Veriler</div>
        <NuxtLink to="/admin/contacts" class="nav-item" active-class="active">
          <i class="bi bi-envelope-fill"></i>
          <span v-if="!sidebarCollapsed">İletişim Formları</span>
        </NuxtLink>
      </nav>
      <div class="sidebar-footer">
        <a href="/" target="_blank" class="nav-item">
          <i class="bi bi-box-arrow-up-right"></i>
          <span v-if="!sidebarCollapsed">Siteyi Gör</span>
        </a>
        <button class="nav-item nav-item-danger w-100" @click="logout">
          <i class="bi bi-box-arrow-right"></i>
          <span v-if="!sidebarCollapsed">Çıkış Yap</span>
        </button>
      </div>
    </aside>

    <div class="admin-main">
      <header class="admin-topbar">
        <div class="d-flex align-items-center gap-3">
          <button class="sidebar-toggle d-lg-none" @click="sidebarCollapsed = !sidebarCollapsed">
            <i class="bi bi-list" style="font-size:1.2rem"></i>
          </button>
          <div>
            <h1 class="topbar-title">{{ currentSection || 'RAMSCAR' }}</h1>
            <p class="topbar-subtitle">{{ currentSubtitle }}</p>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3">
          <span class="badge-status badge-success"><i class="bi bi-circle-fill" style="font-size:6px"></i> Online</span>
        </div>
      </header>

      <main class="admin-content">
        <slot />
      </main>
    </div>
  </div>
  <AdminToast />
  <AdminConfirm />
</template>

<script setup lang="ts">
defineOptions({ name: 'AdminLayout' })

const { logout } = useAdminAuth()
const route = useRoute()

const sidebarCollapsed = ref(false)

const sectionMap: Record<string, [string, string]> = {
  '/admin': ['Kontrol Paneli', 'Genel bakış ve hızlı erişim'],
  '/admin/anasayfa': ['Anasayfa', 'Ana sayfa içeriklerini yönetin'],
  '/admin/services': ['Hizmetler', 'Hizmet kartlarını düzenleyin'],
  '/admin/products': ['Ürünlerimiz', 'Ürün kataloğunu yönetin'],
  '/admin/help': ['Yardım Merkezi', 'Yardım kategorileri ve bölümlerini yönetin'],
  '/admin/hakkimizda': ['Hakkımızda', 'Hakkımızda sayfasını düzenleyin'],
  '/admin/blog': ['Blog Yönetimi', 'Blog yazılarını yönetin'],
  '/admin/iletisim': ['İletişim', 'İletişim bilgilerini düzenleyin'],
  '/admin/is-ortagi': ['İş Ortağı Ol', 'İş ortaklığı sayfasını düzenleyin'],
  '/admin/header-footer': ['Header & Footer', 'Site başlık ve alt bilgisini düzenleyin'],
  '/admin/settings': ['Genel Ayarlar', 'Site geneli ayarları yönetin'],
  '/admin/faq': ['SSS', 'Sık sorulan soruları yönetin'],
  '/admin/contacts': ['İletişim Formları', 'Gelen mesajları inceleyin'],
  '/admin/uretim': ['Üretim Yönetimi', 'Filtre üretim emirleri ve takibi'],
  '/admin/musteriler': ['Müşteriler', 'Müşteri yönetimi ve cari takip'],
  '/admin/musteriler/olustur': ['Yeni Müşteri', 'Müşteri bilgilerini girin'],
  '/admin/kullanicilar': ['Kullanıcılar', 'Sistem kullanıcıları ve roller'],
}

const currentPath = computed(() => {
  const full = route.path
  if (sectionMap[full]) return full
  return '/' + full.split('/').slice(1, 3).join('/')
})
const currentSection = computed(() => sectionMap[currentPath.value]?.[0] ?? '')
const currentSubtitle = computed(() => sectionMap[currentPath.value]?.[1] ?? '')
</script>

<style scoped>
.topbar-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
  color: #1e293b;
  line-height: 1.2;
}
.topbar-subtitle {
  font-size: 0.78rem;
  color: #64748b;
  margin: 0;
}
</style>
