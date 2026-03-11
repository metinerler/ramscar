<template>
  <div class="help-center-layout">
    <header class="help-center-header">
      <div class="container help-center-header-inner">
        <NuxtLink to="/" class="help-center-brand" aria-label="RAMSCAR ana sayfa">
          <img src="/ramscarlogo.png" alt="RAMSCAR" class="help-center-brand-logo">
        </NuxtLink>

        <div class="help-center-search">
          <input
            v-model="searchQuery"
            type="text"
            class="help-center-search-input"
            :placeholder="t('helpLayout.placeholder')"
            @keyup.enter="goSearch"
          >
          <button type="button" class="help-center-search-submit" @click="goSearch">
            {{ t('header.search') }}
          </button>
        </div>

        <nav class="help-center-nav" aria-label="Yardım merkezi üst menü">
          <NuxtLink to="/urunler" class="help-center-nav-link">{{ t('helpLayout.nav.products') }}</NuxtLink>
          <NuxtLink to="/hizmetler" class="help-center-nav-link">{{ t('helpLayout.nav.services') }}</NuxtLink>
          <NuxtLink to="/yardim" class="help-center-nav-link active">{{ t('helpLayout.nav.help') }}</NuxtLink>
          <NuxtLink to="/hakkimizda" class="help-center-nav-link">{{ t('helpLayout.nav.corporate') }}</NuxtLink>
        </nav>

        <div class="help-center-header-actions">
          <NuxtLink to="/listem" class="help-center-list-button">
            <span>{{ t('helpLayout.list') }}</span>
            <span v-if="listCount" class="help-center-list-badge">{{ listCount }}</span>
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="help-center-layout-main">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const searchQuery = ref('')
const { t, initLocale } = useSiteI18n()
const { count: listCount, syncFromStorage } = useProductList()

const goSearch = () => {
  if (searchQuery.value.trim()) {
    navigateTo(`/urunler?q=${encodeURIComponent(searchQuery.value.trim())}`)
  }
}

onMounted(() => {
  initLocale()
  syncFromStorage()
})
</script>

<style scoped>
.help-center-layout {
  min-height: 100vh;
}

.help-center-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid #eceff3;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.help-center-header-inner {
  display: grid;
  grid-template-columns: auto minmax(280px, 420px) 1fr auto;
  align-items: center;
  gap: 1.25rem;
  min-height: 72px;
  padding: 0.5rem 0;
}

.help-center-brand {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
}

.help-center-brand-logo {
  display: block;
  width: auto;
  height: 38px;
}

.help-center-search {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 46px;
  padding: 0 0.5rem 0 0.85rem;
  border: 1px solid #d8dee7;
  border-radius: 16px;
  background: #ffffff;
}

.help-center-search:focus-within {
  border-color: #d8dee7;
  box-shadow: 0 0 0 4px rgba(193, 18, 31, 0.06);
}

.help-center-search-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: #111827;
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0;
}

.help-center-search-input::placeholder {
  color: #8a94a3;
}

.help-center-search-submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 50px;
  height: 34px;
  padding: 0 0.8rem;
  border: 1px solid #e5e7eb;
  border-radius: 11px;
  background: #ffffff;
  color: #344054;
  font-size: 0.76rem;
  font-weight: 800;
  cursor: pointer;
}

.help-center-search-submit:hover {
  border-color: #d0d5dd;
  background: #f8fafc;
}

.help-center-nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.18rem;
  flex: 1 1 auto;
}

.help-center-nav-link {
  padding: 0.45rem 0.82rem;
  color: #1f2937;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.help-center-nav-link:hover,
.help-center-nav-link.active {
  color: #c1121f;
}

.help-center-header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 0 0 auto;
}

.help-center-list-button {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 42px;
  padding: 0 0.95rem;
  border: 1px solid #d8dee7;
  border-radius: 14px;
  background: #ffffff;
  color: #101828;
  font-size: 0.86rem;
  font-weight: 800;
  text-decoration: none;
}

.help-center-list-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 0.35rem;
  border-radius: 999px;
  background: #f3f4f6;
  color: #101828;
  font-size: 0.68rem;
  font-weight: 900;
}

.help-center-layout-main {
  min-height: 60vh;
}

@media (max-width: 991px) {
  .help-center-header-inner {
    grid-template-columns: 1fr auto;
    min-height: 64px;
  }

  .help-center-brand-logo {
    height: 34px;
  }

  .help-center-search {
    grid-column: 1 / -1;
    order: 3;
  }

  .help-center-nav {
    display: none;
  }
}

@media (max-width: 767px) {
  .help-center-header-inner {
    gap: 0.75rem;
    min-height: 60px;
  }

  .help-center-brand-logo {
    height: 31px;
  }

  .help-center-search {
    min-height: 42px;
    padding: 0 0.45rem 0 0.72rem;
  }

  .help-center-search-input {
    font-size: 0.82rem;
  }

  .help-center-search-submit {
    min-width: 46px;
    height: 32px;
    padding: 0 0.7rem;
    font-size: 0.72rem;
  }

  .help-center-list-button {
    min-height: 38px;
    padding: 0 0.78rem;
    font-size: 0.8rem;
  }
}
</style>
