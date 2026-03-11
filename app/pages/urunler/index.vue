<template>
  <div class="products-page">
    <section id="urun-katalogu" class="catalog-showcase">
      <div class="container">
        <div class="catalog-layout">
          <aside class="catalog-sidebar">
            <div class="sidebar-head">
              <div>
                <span class="sidebar-kicker">Filtre Paneli</span>
                <h2>Ürün Filtreleri</h2>
              </div>

              <button type="button" class="sidebar-reset" @click="resetFilters">Temizle</button>
            </div>

            <div class="sidebar-group">
              <div class="sidebar-group-head">
                <h3>Kategori</h3>
                <span>{{ filters.categories.length || 'Tümü' }}</span>
              </div>

              <div class="filter-check-list">
                <label v-for="category in categories" :key="category.key" class="filter-check">
                  <input
                    type="checkbox"
                    :checked="filters.categories.includes(category.key)"
                    @change="toggleCategory(category.key)"
                  >
                  <span class="filter-check-ui">
                    <i class="bi bi-check-lg"></i>
                  </span>
                  <span class="filter-check-copy">
                    <i :class="`bi ${category.icon}`"></i>
                    {{ category.label }}
                  </span>
                  <span class="filter-check-count">{{ getCategoryCount(category.key) }}</span>
                </label>
              </div>
            </div>

            <div class="sidebar-group">
              <div class="sidebar-group-head">
                <h3>Marka</h3>
                <span>{{ filters.brands.length || 'Tümü' }}</span>
              </div>

              <div class="filter-check-list brand-check-list">
                <label v-for="brand in brandOptions" :key="brand.name" class="filter-check">
                  <input
                    type="checkbox"
                    :checked="filters.brands.includes(brand.name)"
                    @change="toggleBrand(brand.name)"
                  >
                  <span class="filter-check-ui">
                    <i class="bi bi-check-lg"></i>
                  </span>
                  <span class="filter-check-copy">{{ brand.name }}</span>
                  <span class="filter-check-count">{{ brand.count }}</span>
                </label>
              </div>
            </div>

            <div class="sidebar-group">
              <div class="sidebar-group-head">
                <h3>Referans Arama</h3>
                <span>Kod</span>
              </div>

              <div class="sidebar-field-stack">
                <label class="sidebar-field">
                  <span>Ürün Kodu</span>
                  <span class="sidebar-input">
                    <input
                      v-model="filters.code"
                      type="text"
                      placeholder="Örn: RB-1042"
                    >
                  </span>
                </label>

                <label class="sidebar-field">
                  <span>OEM Numarası</span>
                  <span class="sidebar-input">
                    <input
                      v-model="filters.oem"
                      type="text"
                      placeholder="OEM numarası"
                    >
                  </span>
                </label>

                <label class="sidebar-field">
                  <span>Sıralama</span>
                  <span class="sidebar-input sidebar-select">
                    <select v-model="filters.sort">
                      <option value="order">Önerilen</option>
                      <option value="title_asc">A → Z</option>
                      <option value="title_desc">Z → A</option>
                    </select>
                  </span>
                </label>
              </div>
            </div>

            <div class="sidebar-summary">
              <span class="sidebar-summary-kicker">Katalog Özeti</span>
              <strong>{{ filterResultLabel }}</strong>
              <p>Filtreleri güncelledikçe sağ taraftaki ürün sergileme alanı anlık olarak daralır.</p>

              <NuxtLink to="/listem" class="sidebar-summary-link">
                <i class="bi bi-list-check"></i>Listem ({{ productListItems.length }})
              </NuxtLink>
            </div>
          </aside>

          <div class="catalog-main">
            <div class="catalog-toolbar">
              <div class="catalog-tabs">
                <button
                  type="button"
                  class="catalog-tab"
                  :class="{ active: viewMode === 'all' }"
                  @click="setViewMode('all')"
                >
                  Tümü
                </button>
                <button
                  type="button"
                  class="catalog-tab"
                  :class="{ active: viewMode === 'active' }"
                  @click="setViewMode('active')"
                >
                  Aktif
                </button>
                <button
                  type="button"
                  class="catalog-tab"
                  :class="{ active: viewMode === 'listed' }"
                  @click="setViewMode('listed')"
                >
                  Listem
                </button>
              </div>

              <div class="catalog-toolbar-actions">
                <label class="toolbar-search">
                  <input
                    v-model="filters.search"
                    type="text"
                    placeholder="Ürün, açıklama veya marka ara"
                  >
                </label>

                <NuxtLink to="/listem" class="toolbar-list-link">
                  <span class="toolbar-list-copy">Listem</span>
                  <strong>{{ productListItems.length }}</strong>
                </NuxtLink>
              </div>
            </div>

            <div class="catalog-main-head">
              <div>
                <h2>Ürünler</h2>
              </div>

              <div class="catalog-main-meta">
                <span class="catalog-main-result">
                  {{ filterResultLabel }}
                </span>

                <label class="catalog-per-page">
                  <span>Göster</span>
                  <select v-model.number="pageSize">
                    <option :value="8">8</option>
                    <option :value="12">12</option>
                    <option :value="16">16</option>
                  </select>
                </label>
              </div>
            </div>

            <div v-if="activeFilterChips.length" class="active-filters-row">
              <span class="active-filters-label">Aktif filtreler</span>

              <div class="active-filters-list">
                <button
                  v-for="chip in activeFilterChips"
                  :key="chip.key"
                  type="button"
                  class="active-filter-chip"
                  @click="clearFilter(chip.key)"
                >
                  <span>{{ chip.label }}</span>
                  <i class="bi bi-x-lg"></i>
                </button>
              </div>
            </div>

            <div v-if="loading" class="catalog-panel-state">
              <div class="spinner"></div>
              <span>Ürünler yükleniyor...</span>
            </div>

            <div v-else-if="filteredProducts.length === 0" class="catalog-panel-state empty">
              <i class="bi bi-inbox"></i>
              <h4>Ürün bulunamadı</h4>
              <p>Filtrelerini gevşet veya tüm kataloğa geri dön.</p>
              <button type="button" class="empty-reset-btn" @click="resetFilters">
                Filtreleri Sıfırla
              </button>
            </div>

            <template v-else>
              <div class="products-grid">
                <NuxtLink
                  v-for="product in paginatedProducts"
                  :key="product.id"
                  :to="`/urunler/${product.id}`"
                  class="product-card"
                >
                  <div class="product-media">
                    <img
                      :src="product.image || '/hero1.png'"
                      :alt="product.title"
                      class="product-image"
                      loading="lazy"
                    >

                    <div v-if="product.brand && getBrandLogo(product.brand)" class="product-media-overlay">
                      <span class="product-brand-badge product-brand-badge-overlay">
                        <img
                          :src="getBrandLogo(product.brand) || undefined"
                          :alt="`${product.brand} logosu`"
                          class="product-brand-logo"
                          loading="lazy"
                        >
                      </span>
                    </div>
                  </div>

                  <div class="product-body">
                    <div class="product-meta-top">
                      <span class="product-code">{{ product.productCode }}</span>
                    </div>

                    <h3 class="product-name">{{ product.title }}</h3>
                    <p class="product-desc">{{ product.description }}</p>

                    <div class="product-ref-grid">
                      <span v-if="product.oemNumbers" class="product-ref-chip"><strong>OEM</strong>{{ product.oemNumbers }}</span>
                      <span v-if="product.mannCode && product.mannCode !== product.productCode" class="product-ref-chip"><strong>Mann</strong>{{ product.mannCode }}</span>
                      <span v-if="product.mahleCode" class="product-ref-chip"><strong>Mahle</strong>{{ product.mahleCode }}</span>
                      <span v-if="product.boschCode" class="product-ref-chip"><strong>Bosch</strong>{{ product.boschCode }}</span>
                      <span v-if="product.ufiCode" class="product-ref-chip"><strong>UFI</strong>{{ product.ufiCode }}</span>
                    </div>
                  </div>

                  <div class="product-action-row">
                    <button
                      type="button"
                      class="product-list-btn"
                      :class="{ active: isInList(product.id) }"
                      @click.prevent.stop="toggleProductList(product)"
                    >
                      <i :class="isInList(product.id) ? 'bi bi-check2-circle' : 'bi bi-plus-circle'"></i>
                      {{ isInList(product.id) ? 'Listede' : 'Listeye Ekle' }}
                    </button>

                    <span class="product-cta">
                      <i class="bi bi-arrow-up-right-circle"></i>Detay
                    </span>
                  </div>
                </NuxtLink>
              </div>

              <div class="catalog-pagination">
                <span class="catalog-pagination-summary">
                  {{ paginationSummary }}
                </span>

                <div class="pagination-controls">
                  <button
                    type="button"
                    class="pagination-nav"
                    :disabled="currentPage === 1"
                    @click="goToPage(currentPage - 1)"
                  >
                    <i class="bi bi-chevron-left"></i>
                  </button>

                  <button
                    v-for="page in visiblePages"
                    :key="page"
                    type="button"
                    class="pagination-page"
                    :class="{ active: page === currentPage }"
                    @click="goToPage(page)"
                  >
                    {{ page }}
                  </button>

                  <button
                    type="button"
                    class="pagination-nav"
                    :disabled="currentPage === totalPages"
                    @click="goToPage(currentPage + 1)"
                  >
                    <i class="bi bi-chevron-right"></i>
                  </button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

type ViewMode = 'all' | 'active' | 'listed'
type SortMode = 'order' | 'title_asc' | 'title_desc'

interface Product {
  id: string
  brand?: string | null
  category?: string | null
  title: string
  description: string
  productCode: string
  oemNumbers?: string | null
  mannCode?: string | null
  mahleCode?: string | null
  boschCode?: string | null
  ufiCode?: string | null
  image?: string | null
  order?: number
  active?: boolean
}

interface FilterState {
  search: string
  code: string
  oem: string
  sort: SortMode
  categories: string[]
  brands: string[]
}

const route = useRoute()
const { getBrandLogo } = useBrandLogos()
const {
  items: productListItems,
  syncFromStorage,
  addProduct,
  removeProduct,
  isInList,
} = useProductList()

const products = ref<Product[]>([])
const loading = ref(true)
const currentPage = ref(1)
const pageSize = ref(8)
const viewMode = ref<ViewMode>('all')
const filters = ref<FilterState>({
  search: '',
  code: '',
  oem: '',
  sort: 'order',
  categories: [],
  brands: [],
})

const categories = [
  { key: 'Hava Filtresi', icon: 'bi-wind', label: 'Hava Filtresi' },
  { key: 'Yakıt Filtresi', icon: 'bi-fuel-pump-fill', label: 'Yakıt Filtresi' },
  { key: 'Kabin Filtresi', icon: 'bi-fan', label: 'Kabin Filtresi' },
]

const normalize = (value?: string | null) => String(value || '').toLowerCase().trim()

const brandOptions = computed(() => {
  const counts = new Map<string, number>()

  products.value.forEach((product) => {
    const brand = String(product.brand || '').trim()
    if (!brand) return
    counts.set(brand, (counts.get(brand) || 0) + 1)
  })

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, 'tr'))
})

const categoryCounts = computed(() => {
  const counts = new Map<string, number>()

  products.value.forEach((product) => {
    const category = String(product.category || '').trim()
    if (!category) return
    counts.set(category, (counts.get(category) || 0) + 1)
  })

  return counts
})

const listedIds = computed(() => new Set(productListItems.value.map((item) => item.id)))

const filteredProducts = computed(() => {
  const searchValue = normalize(filters.value.search)
  const codeValue = normalize(filters.value.code)
  const oemValue = normalize(filters.value.oem)
  const selectedCategories = filters.value.categories.map((category) => normalize(category))
  const selectedBrands = filters.value.brands.map((brand) => normalize(brand))

  let result = products.value.filter((product) => {
    if (viewMode.value === 'active' && product.active === false) return false
    if (viewMode.value === 'listed' && !listedIds.value.has(product.id)) return false

    const title = normalize(product.title)
    const description = normalize(product.description)
    const brand = normalize(product.brand)
    const category = normalize(product.category)
    const productCode = normalize(product.productCode)
    const oemNumbers = normalize(product.oemNumbers)
    const mannCode = normalize(product.mannCode)
    const mahleCode = normalize(product.mahleCode)
    const boschCode = normalize(product.boschCode)
    const ufiCode = normalize(product.ufiCode)

    const searchableText = [
      title,
      description,
      brand,
      category,
      productCode,
      oemNumbers,
      mannCode,
      mahleCode,
      boschCode,
      ufiCode,
    ].join(' ')

    const matchesSearch = searchValue ? searchableText.includes(searchValue) : true
    const matchesCode = codeValue
      ? [productCode, mannCode, mahleCode, boschCode, ufiCode].some((value) => value.includes(codeValue))
      : true
    const matchesOem = oemValue
      ? [oemNumbers, mannCode, mahleCode, boschCode, ufiCode].some((value) => value.includes(oemValue))
      : true
    const matchesCategory = selectedCategories.length
      ? selectedCategories.some((value) => category.includes(value))
      : true
    const matchesBrand = selectedBrands.length
      ? selectedBrands.includes(brand)
      : true

    return matchesSearch && matchesCode && matchesOem && matchesCategory && matchesBrand
  })

  if (filters.value.sort === 'title_asc') {
    result = result.slice().sort((a, b) => a.title.localeCompare(b.title, 'tr'))
  } else if (filters.value.sort === 'title_desc') {
    result = result.slice().sort((a, b) => b.title.localeCompare(a.title, 'tr'))
  } else {
    result = result.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  }

  return result
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / pageSize.value)))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredProducts.value.slice(start, start + pageSize.value)
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const current = currentPage.value
  const start = Math.max(1, current - 2)
  const end = Math.min(total, start + 4)
  const pages: number[] = []

  for (let page = Math.max(1, end - 4); page <= end; page += 1) {
    pages.push(page)
  }

  return pages
})

const filterResultLabel = computed(() => {
  if (loading.value) return 'Katalog yükleniyor'

  if (!filteredProducts.value.length) {
    return viewMode.value === 'listed' ? 'Listende ürün yok' : 'Sonuç bulunamadı'
  }

  return `${filteredProducts.value.length} ürün listeleniyor`
})

const paginationSummary = computed(() => {
  if (!filteredProducts.value.length) return 'Gösterilecek ürün yok'

  const start = (currentPage.value - 1) * pageSize.value + 1
  const end = Math.min(currentPage.value * pageSize.value, filteredProducts.value.length)
  return `${start}-${end} arası gösteriliyor • toplam ${filteredProducts.value.length} ürün`
})

const activeFilterChips = computed<Array<{ key: string; label: string }>>(() => {
  const chips: Array<{ key: string; label: string }> = []

  if (viewMode.value === 'active') chips.push({ key: 'view:active', label: 'Aktif ürünler' })
  if (viewMode.value === 'listed') chips.push({ key: 'view:listed', label: 'Listemdekiler' })
  if (filters.value.search) chips.push({ key: 'search', label: `Arama: ${filters.value.search}` })
  if (filters.value.code) chips.push({ key: 'code', label: `Kod: ${filters.value.code}` })
  if (filters.value.oem) chips.push({ key: 'oem', label: `OEM: ${filters.value.oem}` })
  if (filters.value.sort === 'title_asc') chips.push({ key: 'sort', label: 'Sıralama: A → Z' })
  if (filters.value.sort === 'title_desc') chips.push({ key: 'sort', label: 'Sıralama: Z → A' })

  filters.value.categories.forEach((category) => {
    chips.push({ key: `category:${category}`, label: category })
  })

  filters.value.brands.forEach((brand) => {
    chips.push({ key: `brand:${brand}`, label: brand })
  })

  return chips
})

const toggleValue = (values: string[], value: string) => {
  if (values.includes(value)) {
    return values.filter((item) => item !== value)
  }

  return [...values, value]
}

const toggleCategory = (category: string) => {
  filters.value.categories = toggleValue(filters.value.categories, category)
}

const toggleBrand = (brand: string) => {
  filters.value.brands = toggleValue(filters.value.brands, brand)
}

const resetFilters = () => {
  filters.value = {
    search: '',
    code: '',
    oem: '',
    sort: 'order',
    categories: [],
    brands: [],
  }
  viewMode.value = 'all'
}

const clearFilter = (key: string) => {
  if (key === 'search') {
    filters.value.search = ''
    return
  }

  if (key === 'code') {
    filters.value.code = ''
    return
  }

  if (key === 'oem') {
    filters.value.oem = ''
    return
  }

  if (key === 'sort') {
    filters.value.sort = 'order'
    return
  }

  if (key === 'view:active' || key === 'view:listed') {
    viewMode.value = 'all'
    return
  }

  if (key.startsWith('category:')) {
    const category = key.replace('category:', '')
    filters.value.categories = filters.value.categories.filter((item) => item !== category)
    return
  }

  if (key.startsWith('brand:')) {
    const brand = key.replace('brand:', '')
    filters.value.brands = filters.value.brands.filter((item) => item !== brand)
  }
}

const setViewMode = (mode: ViewMode) => {
  viewMode.value = mode
}

const goToPage = (page: number) => {
  currentPage.value = Math.min(Math.max(page, 1), totalPages.value)
}

const getCategoryCount = (category: string) => categoryCounts.value.get(category) || 0

const mapProductToListItem = (product: Product) => ({
  id: product.id,
  brand: product.brand || null,
  category: product.category || null,
  title: product.title,
  description: product.description,
  productCode: product.productCode,
  oemNumbers: product.oemNumbers || null,
  mannCode: product.mannCode || null,
  mahleCode: product.mahleCode || null,
  boschCode: product.boschCode || null,
  ufiCode: product.ufiCode || null,
  image: product.image || '/hero1.png',
})

const toggleProductList = (product: Product) => {
  if (isInList(product.id)) {
    removeProduct(product.id)
    return
  }

  addProduct(mapProductToListItem(product))
}

const applyRouteFilters = () => {
  const searchQuery = typeof route.query.q === 'string' ? route.query.q : ''
  const categoryQuery = typeof route.query.category === 'string' ? route.query.category : ''

  if (searchQuery) {
    filters.value.search = searchQuery
  }

  if (categoryQuery && categories.some((item) => item.key === categoryQuery)) {
    filters.value.categories = [categoryQuery]
  }
}

watch(
  filters,
  () => {
    currentPage.value = 1
  },
  { deep: true }
)

watch(viewMode, () => {
  currentPage.value = 1
})

watch([filteredProducts, pageSize], () => {
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }
})

watch(
  () => [route.query.q, route.query.category],
  () => {
    applyRouteFilters()
  }
)

onMounted(async () => {
  syncFromStorage()
  applyRouteFilters()

  try {
    const productsRes = await $fetch('http://localhost:4000/api/products')
    products.value = productsRes as Product[]
  } catch {
    console.log('Products yüklenemedi')
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.products-page {
  background: #f7f8fa;
}

.catalog-showcase {
  position: relative;
  padding: 7.5rem 0 3rem;
}

.catalog-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 1.2rem;
  align-items: start;
}

.catalog-sidebar,
.catalog-main {
  border: 1px solid #e6e7eb;
  border-radius: 22px;
  background: #ffffff;
}

.catalog-sidebar {
  position: sticky;
  top: 112px;
  padding: 1rem;
}

.sidebar-head,
.sidebar-group-head,
.catalog-toolbar,
.catalog-main-head,
.catalog-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.sidebar-head {
  padding-bottom: 1rem;
  border-bottom: 1px solid #eceef3;
}

.sidebar-kicker,
.sidebar-summary-kicker {
  display: inline-flex;
  align-items: center;
  color: #c1121f;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.sidebar-head h2,
.catalog-main-head h2 {
  margin: 0.2rem 0 0;
  color: #121723;
  font-size: 1.18rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.sidebar-reset {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 84px;
  height: 38px;
  padding: 0 0.85rem;
  border: 1px solid #e1e5eb;
  border-radius: 10px;
  background: #ffffff;
  color: #485463;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}

.sidebar-group {
  padding: 1rem 0;
  border-bottom: 1px solid #eceef3;
}

.sidebar-group:last-of-type {
  border-bottom: none;
}

.sidebar-group-head h3 {
  margin: 0;
  color: #111827;
  font-size: 1rem;
  font-weight: 800;
}

.sidebar-group-head span {
  color: #7b8794;
  font-size: 0.78rem;
  font-weight: 700;
}

.filter-check-list {
  display: grid;
  gap: 0.72rem;
  margin-top: 0.85rem;
}

.brand-check-list {
  max-height: 260px;
  overflow-y: auto;
  padding-right: 0.2rem;
}

.filter-check {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.7rem;
  padding: 0.22rem 0;
  cursor: pointer;
}

.filter-check input {
  display: none;
}

.filter-check-ui {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 7px;
  border: 1.5px solid #d0d5dd;
  background: #ffffff;
  color: transparent;
  transition: all 0.2s ease;
}

.filter-check-ui i {
  font-size: 0.78rem;
}

.filter-check input:checked + .filter-check-ui {
  border-color: #c1121f;
  background: #e85b66;
  color: #ffffff;
}

.filter-check-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  color: #1f2937;
  font-size: 0.92rem;
  font-weight: 600;
}

.filter-check-copy i {
  color: #c1121f;
}

.filter-check-count {
  color: #6b7280;
  font-size: 0.84rem;
}

.sidebar-field-stack {
  display: grid;
  gap: 0.8rem;
  margin-top: 0.85rem;
}

.sidebar-field {
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.sidebar-field > span:first-child {
  color: #4b5563;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.sidebar-input {
  display: flex;
  align-items: center;
}

.sidebar-input input,
.sidebar-input select {
  width: 100%;
  height: 46px;
  padding: 0 0.95rem;
  border: 1px solid #dde2e8;
  border-radius: 12px;
  background: #ffffff;
  color: #111827;
  font-size: 0.92rem;
  outline: none;
}

.sidebar-input input:focus,
.sidebar-input select:focus {
  border-color: #dde2e8;
  box-shadow: none;
}

.sidebar-input select {
  appearance: auto;
}

.sidebar-summary {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 22px;
  border: 1px solid #eceff4;
  background: #fafbfc;
  color: #111827;
}

.sidebar-summary strong {
  display: block;
  margin-top: 0.55rem;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.sidebar-summary p {
  margin: 0.55rem 0 0;
  color: #667085;
  font-size: 0.88rem;
  line-height: 1.65;
}

.sidebar-summary-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1rem;
  color: #111827;
  text-decoration: none;
  font-weight: 700;
}

.catalog-main {
  padding: 1rem;
}

.catalog-toolbar {
  flex-wrap: wrap;
  padding-bottom: 0.95rem;
  border-bottom: 1px solid #eceef3;
}

.catalog-tabs {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.catalog-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 78px;
  min-height: 40px;
  padding: 0.58rem 0.85rem;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: transparent;
  color: #616e7c;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
}

.catalog-tab.active {
  border-color: #111827;
  background: #111827;
  color: #ffffff;
}

.catalog-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  justify-content: flex-end;
}

.toolbar-search {
  display: flex;
  align-items: center;
  min-width: min(360px, 100%);
  flex: 1;
  max-width: 460px;
  min-height: 46px;
  padding: 0 0.85rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
}
.toolbar-search:focus-within {
  border-color: #e2e8f0;
  box-shadow: none;
}

.toolbar-search input {
  flex: 1;
  min-width: 0;
  height: auto;
  padding: 0;
  border: none;
  background: transparent;
  color: #111827;
  font-size: 0.96rem;
  font-weight: 500;
  outline: none;
}

.toolbar-search input::placeholder {
  color: #8a94a3;
}

.toolbar-search input:focus {
  box-shadow: none;
}

.toolbar-list-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0 0.9rem;
  border-radius: 12px;
  border: 1px solid #dde3ea;
  background: #ffffff;
  color: #111827;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 700;
}

.toolbar-list-copy {
  line-height: 1;
}

.toolbar-list-link strong {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 0.38rem;
  border-radius: 999px;
  border: 1px solid #dde3ea;
  background: transparent;
  color: #111827;
  font-size: 0.72rem;
}

.catalog-main-head {
  padding: 0.95rem 0 0.4rem;
}

.catalog-main-meta {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  flex-wrap: wrap;
}

.catalog-main-result {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0;
  border: none;
  background: transparent;
  color: #334155;
  font-size: 0.84rem;
  font-weight: 700;
}

.catalog-per-page {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 42px;
  padding: 0 0 0 0.9rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #ffffff;
  color: #475467;
  font-size: 0.84rem;
  font-weight: 700;
}

.catalog-per-page select {
  height: 40px;
  min-width: 70px;
  padding: 0 0.95rem;
  border: none;
  border-left: 1px solid #e5e7eb;
  background: transparent;
  color: #111827;
  font-weight: 700;
  outline: none;
}

.active-filters-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1rem;
  padding: 0.95rem 0;
  border-top: 1px solid #eceef3;
  border-bottom: 1px solid #eceef3;
  flex-wrap: wrap;
}

.active-filters-label {
  color: #6b7280;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.active-filters-list {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.active-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.58rem 0.78rem;
  border-radius: 999px;
  border: 1px solid #e4e7ec;
  background: #ffffff;
  color: #344054;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
}

.active-filter-chip:hover {
  border-color: #e4e7ec;
}

.active-filter-chip i {
  font-size: 0.7rem;
}

.catalog-panel-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  min-height: 360px;
  border: 1px solid #edf0f4;
  border-radius: 24px;
  background: #ffffff;
  color: #6b7280;
  text-align: center;
}

.catalog-panel-state.empty i {
  color: #d0d5dd;
  font-size: 2.8rem;
}

.catalog-panel-state h4 {
  margin: 0;
  color: #111827;
  font-size: 1.4rem;
  font-weight: 800;
}

.catalog-panel-state p {
  margin: 0;
  max-width: 36ch;
  line-height: 1.7;
}

.empty-reset-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.82rem 1.05rem;
  border: 1px solid #d0d5dd;
  border-radius: 14px;
  background: #ffffff;
  color: #111827;
  font-weight: 700;
  cursor: pointer;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid #eceef3;
  border-top-color: #c1121f;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  min-height: 100%;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  background: #ffffff;
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s ease;
}

.product-card:hover {
  border-color: #d7dde6;
}

.product-brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 72px;
  min-height: 34px;
  padding: 0.2rem 0.25rem;
}

.product-brand-logo {
  display: block;
  width: auto;
  max-width: 72px;
  height: 26px;
  object-fit: contain;
}

.product-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  border-radius: 18px;
  background:
    radial-gradient(circle at top, rgba(193, 18, 31, 0.08), transparent 42%),
    linear-gradient(180deg, #fafbfc 0%, #f2f4f7 100%);
  border: 1px solid #edf0f4;
  overflow: hidden;
}

.product-media-overlay {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  z-index: 1;
}

.product-brand-badge-overlay {
  background: transparent;
  border: none;
  border-radius: 0;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.72rem;
}

.product-meta-top {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.55rem;
}

.product-code {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.38rem 0.58rem;
  border-radius: 10px;
  background: #f4f6f8;
  color: #475467;
  font-size: 0.72rem;
  font-weight: 800;
  white-space: nowrap;
}

.product-name {
  margin: 0;
  color: #111827;
  font-size: 1.03rem;
  font-weight: 800;
  line-height: 1.34;
}

.product-desc {
  margin: 0;
  color: #667085;
  font-size: 0.88rem;
  line-height: 1.62;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-ref-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.product-ref-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.36rem;
  padding: 0.38rem 0.54rem;
  border-radius: 999px;
  background: #f7f8fb;
  border: 1px solid #ebeef4;
  color: #4b5563;
  font-size: 0.72rem;
  line-height: 1.3;
}

.product-ref-chip strong {
  color: #c1121f;
  font-weight: 800;
}

.product-action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.2rem;
}

.product-list-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.68rem 0.84rem;
  border-radius: 12px;
  border: 1px solid #dce2ea;
  background: #ffffff;
  color: #1f2937;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.product-list-btn:hover {
  border-color: #c1121f;
  color: #c1121f;
}

.product-list-btn.active {
  background: #fff1f2;
  border-color: #f3b7bd;
  color: #c1121f;
}

.product-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #c1121f;
  font-size: 0.84rem;
  font-weight: 700;
}

.catalog-pagination {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eceef3;
  flex-wrap: wrap;
}

.catalog-pagination-summary {
  color: #667085;
  font-size: 0.88rem;
  font-weight: 600;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.pagination-nav,
.pagination-page {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  height: 42px;
  padding: 0 0.65rem;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  background: #ffffff;
  color: #344054;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.pagination-page.active {
  background: #171b22;
  border-color: #171b22;
  color: #ffffff;
}

.pagination-nav:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

@media (max-width: 1199px) {
  .catalog-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-sidebar {
    position: static;
  }

  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 991px) {
  .catalog-toolbar,
  .catalog-main-head,
  .catalog-pagination {
    align-items: stretch;
    flex-direction: column;
  }

  .catalog-toolbar-actions {
    width: 100%;
    flex-direction: column;
  }

  .toolbar-search {
    width: 100%;
    min-width: 100%;
    max-width: none;
  }

  .toolbar-list-link {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 767px) {
  .catalog-showcase {
    padding: 7.1rem 0 3rem;
  }

  .catalog-sidebar,
  .catalog-main {
    padding: 1rem;
    border-radius: 22px;
  }

  .sidebar-head,
  .sidebar-group-head {
    align-items: flex-start;
  }

  .products-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .product-media {
    min-height: 220px;
  }

  .product-action-row {
    flex-direction: column;
    align-items: stretch;
  }

  .product-list-btn,
  .product-cta {
    justify-content: center;
  }

  .pagination-controls {
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>
