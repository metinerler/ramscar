<template>
  <header class="header-modern fixed-top" :class="{ 'header-compact': isHelpCenterPage }">
    <!-- Üst Bar -->
    <div class="header-top">
      <div class="container header-top-inner">
        <div class="header-top-left">
          <span><i class="bi bi-telephone me-1"></i>{{ headerPhone }}</span>
          <span><i class="bi bi-envelope me-1"></i>{{ headerEmail }}</span>
        </div>
        <div class="header-top-right">
          <NuxtLink to="/is-ortagi-ol" class="header-top-action">{{ t('header.dealer') }}<i class="bi bi-arrow-right ms-1"></i></NuxtLink>
          <NuxtLink to="/listem" class="header-top-action">{{ t('header.b2b') }}<i class="bi bi-arrow-right ms-1"></i></NuxtLink>
        </div>
      </div>
    </div>

    <!-- Ana Header -->
    <div class="header-main">
      <div class="container header-main-inner">

        <!-- Logo -->
        <NuxtLink to="/" class="navbar-brand">
          <img src="/ramscarlogo.png" alt="RAMSCAR" class="brand-logo">
        </NuxtLink>

        <!-- Arama -->
        <div ref="searchBoxRef" class="header-search" :class="{ open: isSearchOpen }">
          <i class="bi bi-search header-search-icon"></i>
          <input
            v-model="searchQuery"
            type="text"
            class="form-control"
            :placeholder="t('header.placeholder')"
            @focus="openSearch"
            @input="openSearch"
            @keyup.enter="goSearch"
          >
          <Button type="button" variant="primary" size="sm" :label="t('header.search')" @click="goSearch" />

          <div v-if="isSearchOpen" class="header-search-panel">
            <div v-if="recentSearches.length" class="header-search-group">
              <span class="header-search-label">{{ t('header.recent') }}</span>
              <button
                v-for="item in recentSearches"
                :key="`recent-${item}`"
                type="button"
                class="header-search-suggestion"
                @click="goSearch(item)"
              >
                <i class="bi bi-clock-history"></i>
                <span>{{ item }}</span>
              </button>
            </div>

            <div class="header-search-group">
              <span class="header-search-label">{{ t('header.suggestions') }}</span>
              <button
                v-for="item in filteredSuggestions"
                :key="`suggestion-${item}`"
                type="button"
                class="header-search-suggestion"
                @click="goSearch(item)"
              >
                <i class="bi bi-arrow-up-right"></i>
                <span>{{ item }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Menü -->
        <nav class="header-menu">
          <ul class="header-menu-list">
            <li class="nav-item">
              <NuxtLink to="/urunler" class="nav-link">{{ t('header.nav.products') }}</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/hizmetler" class="nav-link">{{ t('header.nav.services') }}</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/yardim" class="nav-link">{{ t('header.nav.help') }}</NuxtLink>
            </li>
            <li class="nav-item dropdown" @mouseenter="kurumMenuOpen = true" @mouseleave="kurumMenuOpen = false">
              <a class="nav-link dropdown-toggle" href="#">{{ t('header.nav.corporate') }}</a>
              <div v-show="kurumMenuOpen" class="dropdown-panel">
                <NuxtLink to="/hakkimizda" class="dropdown-item">{{ t('header.nav.about') }}</NuxtLink>
                <NuxtLink to="/blog" class="dropdown-item">{{ t('header.nav.blog') }}</NuxtLink>
                <NuxtLink to="/iletisim" class="dropdown-item">{{ t('header.nav.contact') }}</NuxtLink>
              </div>
            </li>
          </ul>
        </nav>

        <!-- Aksiyon -->
        <div class="header-actions">
          <NuxtLink to="/listem" class="btn-listem">
            <i class="bi bi-bookmark-plus"></i>
            <span class="btn-listem-copy">{{ t('header.list') }}</span>
            <span v-if="listCount" class="list-count-badge">{{ listCount }}</span>
          </NuxtLink>
        </div>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'

const SEARCH_STORAGE_KEY = 'ramscar_recent_searches'
const { t, initLocale } = useSiteI18n()
const { get: getSetting } = useSiteSettings()

const headerPhone = computed(() => getSetting('phone1', '+90 212 000 00 00'))
const headerEmail = computed(() => getSetting('email1', 'bilgi@ramscar.com.tr'))

const searchQuery = ref('')
const kurumMenuOpen = ref(false)
const isSearchOpen = ref(false)
const recentSearches = ref<string[]>([])
const searchBoxRef = ref<HTMLElement | null>(null)
const { count: listCount, syncFromStorage } = useProductList()
const route = useRoute()
const isHelpCenterPage = computed(() => route.path.startsWith('/yardim'))
const searchSuggestions = computed(() => t<string[]>('header.suggestionsList'))
const filteredSuggestions = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('tr-TR')
  const pool = searchSuggestions.value.filter((item) => !recentSearches.value.includes(item))
  if (!query) return pool.slice(0, 5)
  return pool.filter((item) => item.toLocaleLowerCase('tr-TR').includes(query)).slice(0, 5)
})

const loadRecentSearches = () => {
  if (!import.meta.client) return
  try {
    const stored = localStorage.getItem(SEARCH_STORAGE_KEY)
    recentSearches.value = stored ? JSON.parse(stored) : []
  } catch {
    recentSearches.value = []
  }
}

const saveRecentSearch = (value: string) => {
  if (!import.meta.client) return
  const normalized = value.trim()
  if (!normalized) return
  const next = [normalized, ...recentSearches.value.filter((item) => item !== normalized)].slice(0, 5)
  recentSearches.value = next
  localStorage.setItem(SEARCH_STORAGE_KEY, JSON.stringify(next))
}

const openSearch = () => {
  isSearchOpen.value = true
}

const goSearch = (value?: string | Event) => {
  if (value instanceof Event) value = undefined
  const query = (value ?? searchQuery.value).trim()
  if (query) {
    saveRecentSearch(query)
    isSearchOpen.value = false
    searchQuery.value = query
    navigateTo(`/urunler?q=${encodeURIComponent(query)}`)
  }
}

let removeScrollListener: (() => void) | null = null
let removeClickListener: (() => void) | null = null

onMounted(() => {
  initLocale()
  syncFromStorage()
  loadRecentSearches()

  const updateHeader = () => {
    const header = document.querySelector('.header-modern')
    if (!header) return
    header.classList.toggle('scrolled', window.scrollY > 60)
  }

  const handleDocumentClick = (event: MouseEvent) => {
    const target = event.target as Node | null
    if (!target) return
    if (searchBoxRef.value?.contains(target)) return
    isSearchOpen.value = false
  }

  window.addEventListener('scroll', updateHeader)
  window.addEventListener('click', handleDocumentClick)
  updateHeader()
  removeScrollListener = () => window.removeEventListener('scroll', updateHeader)
  removeClickListener = () => window.removeEventListener('click', handleDocumentClick)
})

onBeforeUnmount(() => {
  removeScrollListener?.()
  removeClickListener?.()
})
</script>

<style scoped>
.header-modern {
  width: 100%;
  z-index: 1000;
  transition: all 0.3s ease;
}
.header-modern.header-compact .header-top {
  display: none;
}
.header-top {
  background: #ffffff;
  border-bottom: 1px solid #e7ebf0;
  color: #333333;
  font-size: 0.82rem;
  padding: 0.3rem 0;
}
.header-top-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header-top-left {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}
.header-top-left i {
  color: #c1121f;
}
.header-top-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.header-top-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: auto;
  padding: 0;
  border: none;
  background: transparent;
  color: #4b5565;
  text-decoration: none;
  font-size: 0.76rem;
  font-weight: 700;
  transition: color 0.2s ease, opacity 0.2s ease;
}
.header-top-action:hover {
  color: #c1121f;
}
.header-main {
  background: white;
  border-bottom: 1px solid #e6e6e6;
  transition: all 0.3s ease;
}
.header-modern.header-compact .header-main {
  box-shadow: 0 2px 14px rgba(15, 23, 42, 0.06);
}
.header-modern.scrolled .header-main {
  box-shadow: 0 2px 16px rgba(0,0,0,0.10);
}
.header-main-inner {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 1.25rem;
  padding: 0.65rem 0;
}
.header-modern.header-compact .header-main-inner {
  grid-template-columns: auto 1fr auto;
  gap: 0.85rem;
  padding: 0.32rem 0;
}
.navbar-brand { display: flex; align-items: center; }
.brand-logo { height: 44px; width: auto; display: block; }
.header-modern.header-compact .brand-logo { height: 34px; }
.header-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 52px;
  padding: 0 0 0 0.25rem;
  background: transparent;
  border: none;
  border-bottom: 1px solid #e4e7ec;
  border-radius: 0;
}
.header-modern.header-compact .header-search {
  display: none;
}
.header-modern.header-compact .header-search {
  min-height: 48px;
  padding-left: 0.2rem;
}
.header-search:focus-within {
  border-color: #d0d5dd;
  box-shadow: none;
}
.header-search-icon {
  color: #98a2b3;
  font-size: 0.92rem;
  flex: 0 0 auto;
}
.header-search .form-control {
  border: none;
  background: transparent;
  box-shadow: none;
  color: #111827;
  font-size: 0.96rem;
  font-weight: 500;
  padding: 0;
}
.header-modern.header-compact .header-search .form-control {
  font-size: 0.9rem;
}
.header-search .form-control:focus {
  box-shadow: none;
}
.header-search .form-control::placeholder {
  color: #8a94a3;
}
.header-search :deep(.btn-custom) {
  min-width: 52px;
  min-height: 36px;
  padding: 0 0.85rem;
  font-size: 0.8rem;
  margin-bottom: 0.2rem;
}

.header-modern.header-compact .header-search :deep(.btn-custom) {
  min-width: 50px;
  min-height: 34px;
  padding: 0 0.8rem;
  font-size: 0.76rem;
}
.header-search-panel {
  position: absolute;
  top: calc(100% + 12px);
  left: 0;
  right: 0;
  z-index: 120;
  padding: 0.9rem;
  border: 1px solid #eceff4;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
}
.header-search-group + .header-search-group {
  margin-top: 0.8rem;
}
.header-search-label {
  display: inline-flex;
  margin-bottom: 0.5rem;
  color: #98a2b3;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.header-search-suggestion {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  width: 100%;
  min-height: 40px;
  padding: 0 0.8rem;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: #1f2937;
  font-size: 0.86rem;
  font-weight: 700;
  text-align: left;
}
.header-search-suggestion:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}
.header-search-suggestion i {
  color: #98a2b3;
  font-size: 0.85rem;
}
.header-search-suggestion:hover i {
  color: #c1121f;
}
.header-menu-list {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}
.header-modern.header-compact .header-menu {
  justify-self: center;
}
.header-modern.header-compact .header-menu-list {
  gap: 0.08rem;
}
.nav-link {
  color: #1a1a1a !important;
  font-weight: 500;
  font-size: 0.95rem;
  padding: 0.45rem 0.85rem !important;
  transition: color 0.2s;
  white-space: nowrap;
  text-decoration: none;
}
.header-modern.header-compact .nav-link {
  font-size: 0.84rem;
  padding: 0.24rem 0.58rem !important;
}
.nav-link:hover, .nav-link.router-link-active { color: #c1121f !important; }
.nav-item.dropdown { position: relative; }
.dropdown-panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.10);
  min-width: 160px;
  padding: 0.4rem 0;
  z-index: 100;
}
.dropdown-item {
  display: block;
  padding: 0.5rem 1rem;
  color: #333;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}
.dropdown-item:hover {
  background: #fafafa;
  border-left-color: #c1121f;
  color: #c1121f;
}
.btn-listem {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  min-height: 40px;
  padding: 0 0.78rem;
  border-radius: 12px;
  border: 1px solid #dce2ea;
  background: #ffffff;
  color: #1f2937;
  font-weight: 800;
  font-size: 0.82rem;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}
.header-modern.header-compact .btn-listem {
  min-height: 36px;
  padding: 0 0.68rem;
  font-size: 0.74rem;
}
.btn-listem:hover {
  background: #fff1f2;
  border-color: #f3b7bd;
  color: #c1121f;
}
.btn-listem i {
  font-size: 0.88rem;
  line-height: 1;
}
.btn-listem-copy {
  line-height: 1;
}
.list-count-badge {
  min-width: 24px;
  height: 24px;
  padding: 0 0.38rem;
  border-radius: 999px;
  border: 1px solid #dce2ea;
  background: #ffffff;
  color: #1f2937;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 800;
  line-height: 1;
}
.btn-listem:hover .list-count-badge {
  border-color: #f3b7bd;
  background: #fff1f2;
  color: #c1121f;
}
.header-modern.header-compact .list-count-badge {
  min-width: 20px;
  height: 20px;
  font-size: 0.62rem;
}
@media (max-width: 992px) {
  .header-main-inner { grid-template-columns: 1fr auto; }
  .header-search { grid-column: 1 / -1; order: 3; }
  .header-menu { display: none; }
  .header-search :deep(.btn-custom) { min-width: 56px; }
}

@media (max-width: 767px) {
  .header-top-left {
    gap: 0.7rem;
    font-size: 0.72rem;
  }

  .header-top-action {
    font-size: 0.68rem;
  }

  .header-search-panel {
    padding: 0.75rem;
  }
}
</style>
