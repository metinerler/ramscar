<template>
  <div class="product-detail-page">
    <section class="product-detail-content">
      <div class="container">
        <div class="detail-shell">
          <div class="detail-topbar">
            <nav class="detail-breadcrumb" aria-label="breadcrumb">
              <NuxtLink to="/">Ana Sayfa</NuxtLink>
              <span>/</span>
              <NuxtLink to="/urunler">Ürünler</NuxtLink>
              <span>/</span>
              <span>{{ loading ? 'Detay' : product?.title || 'Detay' }}</span>
            </nav>

            <NuxtLink to="/urunler" class="detail-back-link">
              <i class="bi bi-arrow-left"></i>Tüm Ürünler
            </NuxtLink>
          </div>

          <div v-if="loading" class="detail-status">Ürün bilgileri yükleniyor...</div>
          <div v-else-if="error || !product" class="detail-status detail-status-error">
            Ürün bulunamadı.
          </div>

          <template v-else>
            <section class="detail-showcase">
              <div class="gallery-panel">
                <div class="gallery-stage">
                  <div v-if="selectedGalleryItem?.kind === 'image'" class="gallery-stage-frame">
                    <img
                      :src="productImage"
                      :alt="product.title"
                      class="gallery-main-image"
                    >
                  </div>

                  <div v-else-if="selectedGalleryItem?.kind === 'brand'" class="gallery-stage-alt">
                    <div class="gallery-brand-stage">
                      <img
                        v-if="brandLogo"
                        :src="brandLogo"
                        :alt="`${product.brand} logosu`"
                        class="gallery-brand-logo"
                      >
                      <strong>{{ product.brand || 'Marka Bilgisi' }}</strong>
                      <span>Üretici / araç markası eşleşmesi</span>
                    </div>
                  </div>

                  <div v-else class="gallery-stage-alt">
                    <div class="gallery-code-stage">
                      <span class="gallery-code-label">Ürün Kodu</span>
                      <strong>{{ product.productCode }}</strong>
                      <p>{{ product.category || 'Filtre Grubu' }}</p>
                    </div>
                  </div>
                </div>

                <div class="gallery-thumbs">
                  <button
                    v-for="item in galleryItems"
                    :key="item.id"
                    type="button"
                    class="gallery-thumb"
                    :class="{ active: activeGalleryId === item.id }"
                    @click="activeGalleryId = item.id"
                  >
                    <img
                      v-if="item.kind === 'image'"
                      :src="productImage"
                      :alt="product.title"
                      class="gallery-thumb-image"
                    >
                    <img
                      v-else-if="item.kind === 'brand' && brandLogo"
                      :src="brandLogo"
                      :alt="`${product.brand} logosu`"
                      class="gallery-thumb-logo"
                    >
                    <span v-else class="gallery-thumb-code">{{ product.productCode }}</span>
                  </button>
                </div>
              </div>

              <div class="detail-panel">
                <div class="detail-header">
                  <span class="detail-stock-badge">
                    {{ product.active === false ? 'Pasif Ürün' : 'Aktif Ürün' }}
                  </span>
                  <span class="detail-sku">SKU: {{ product.productCode }}</span>
                </div>

                <h1 class="detail-title">{{ product.title }}</h1>

                <p class="detail-description">{{ product.description }}</p>

                <div class="detail-tag-row">
                  <span v-if="product.brand" class="detail-tag">{{ product.brand }}</span>
                  <span class="detail-tag">{{ product.category || 'Filtre' }}</span>
                  <span v-if="product.oemNumbers" class="detail-tag detail-tag-accent">
                    OEM: {{ product.oemNumbers }}
                  </span>
                </div>

                <div class="detail-meta-list">
                  <article
                    v-for="item in quickFacts"
                    :key="item.label"
                    class="detail-meta-item"
                  >
                    <span>{{ item.label }}</span>
                    <strong>{{ item.value }}</strong>
                  </article>
                </div>

                <div class="detail-actions">
                  <button
                    type="button"
                    class="detail-primary-button"
                    :class="{ active: isInList(product.id) }"
                    @click="toggleProductList"
                  >
                    <i :class="isInList(product.id) ? 'bi bi-check2-circle' : 'bi bi-plus-circle'"></i>
                    {{ isInList(product.id) ? 'Listede' : 'Listeye Ekle' }}
                  </button>

                  <NuxtLink to="/iletisim" class="detail-secondary-button">
                    <i class="bi bi-envelope"></i>Teklif Alın
                  </NuxtLink>
                </div>

                <div class="detail-support-row">
                  <span><i class="bi bi-check2-circle"></i>OEM eşleştirme desteği</span>
                  <span><i class="bi bi-check2-circle"></i>Kurumsal teklif süreci</span>
                </div>
              </div>
            </section>

            <section class="detail-tabs-section">
              <div class="detail-tab-buttons" role="tablist" aria-label="Urun detay sekmeleri">
                <button
                  v-for="tab in tabs"
                  :key="tab.id"
                  type="button"
                  class="detail-tab-button"
                  :class="{ active: activeTab === tab.id }"
                  @click="activeTab = tab.id"
                >
                  {{ tab.label }}
                </button>
              </div>

              <div class="detail-tab-panel">
                <div v-if="activeTab === 'specs'" class="detail-flow">
                  <section class="detail-block">
                    <h2>Teknik Özellikler</h2>

                    <div class="spec-list">
                      <article
                        v-for="item in specificationItems"
                        :key="item.label"
                        class="spec-row"
                      >
                        <span>{{ item.label }}</span>
                        <strong>{{ item.value }}</strong>
                      </article>
                    </div>
                  </section>

                  <section class="detail-block">
                    <h2>Ürün Özeti</h2>

                    <ul class="overview-list">
                      <li v-for="bullet in overviewBullets" :key="bullet">{{ bullet }}</li>
                    </ul>
                  </section>
                </div>

                <div v-else-if="activeTab === 'overview'" class="detail-flow">
                  <section class="detail-block detail-block-wide">
                    <h2>Detaylı Açıklama</h2>
                    <p class="detail-paragraph">{{ product.description }}</p>
                  </section>

                  <section class="detail-block">
                    <h2>Muadil Kodlar</h2>

                    <div v-if="referenceItems.length" class="reference-list">
                      <article
                        v-for="item in referenceItems"
                        :key="item.label"
                        class="reference-row"
                      >
                        <span>{{ item.label }}</span>
                        <strong>{{ item.value }}</strong>
                      </article>
                    </div>

                    <p v-else class="detail-muted">Bu ürün için ek muadil kod bilgisi bulunmuyor.</p>
                  </section>
                </div>

                <div v-else class="detail-flow">
                  <section class="detail-block">
                    <h2>Doküman ve Destek</h2>

                    <div class="resource-actions">
                      <NuxtLink to="/iletisim" class="resource-action-link">
                        <i class="bi bi-file-earmark-text"></i>
                        <span>Teknik Bilgi Talebi</span>
                      </NuxtLink>

                      <NuxtLink to="/iletisim" class="resource-action-link">
                        <i class="bi bi-sliders"></i>
                        <span>OEM Eşleştirme</span>
                      </NuxtLink>
                    </div>
                  </section>

                  <section class="detail-block">
                    <h2>Operasyon Notları</h2>

                    <ul class="overview-list">
                      <li>Kurumsal satın alma ve teklif talepleri için destek sağlanır.</li>
                      <li>Stok, termin ve ürün uygunluğu sipariş öncesi teyit edilir.</li>
                      <li>Listeye ekleyerek birden fazla ürün için toplu talep oluşturabilirsiniz.</li>
                    </ul>
                  </section>
                </div>
              </div>
            </section>

            <section class="related-products-section">
              <div class="related-section-head">
                <div>
                  <span class="related-section-chip">Benzer Ürünler</span>
                  <h2>İlgili ürünler ve alternatifler</h2>
                </div>

                <NuxtLink to="/urunler" class="related-all-link">
                  Tüm Ürünleri Gör <i class="bi bi-arrow-right-short"></i>
                </NuxtLink>
              </div>

              <div v-if="similarProducts.length" class="related-list">
                <NuxtLink
                  v-for="similar in similarProducts"
                  :key="similar.id"
                  :to="`/urunler/${similar.id}`"
                  class="related-item"
                >
                  <div class="related-media">
                    <img
                      :src="similar.image || '/hero1.png'"
                      :alt="similar.title"
                      class="related-image"
                      loading="lazy"
                    >
                  </div>

                  <div class="related-body">
                    <span class="related-code">{{ similar.productCode }}</span>
                    <h3>{{ similar.title }}</h3>
                    <p>{{ similar.description }}</p>
                  </div>
                </NuxtLink>
              </div>

              <div v-else class="detail-status">Benzer ürün bulunamadı.</div>
            </section>
          </template>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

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

interface ReferenceItem {
  label: string
  value: string
}

type TabKey = 'specs' | 'overview' | 'resources'

const tabs: Array<{ id: TabKey; label: string }> = [
  { id: 'specs', label: 'Teknik Özellikler' },
  { id: 'overview', label: 'Ürün İncelemesi' },
  { id: 'resources', label: 'Doküman & Destek' },
]

const route = useRoute()
const product = ref<Product | null>(null)
const allProducts = ref<Product[]>([])
const loading = ref(true)
const error = ref(false)
const activeTab = ref<TabKey>('specs')
const activeGalleryId = ref('image')

const { getBrandLogo } = useBrandLogos()
const { syncFromStorage, addProduct, removeProduct, isInList } = useProductList()

const normalize = (value?: string | null) => String(value || '').trim().toLocaleLowerCase('tr-TR')

const buildReferenceItems = (item: Product | null): ReferenceItem[] => {
  if (!item) return []

  return [
    { label: 'OEM', value: String(item.oemNumbers || '').trim() },
    { label: 'Mann', value: String(item.mannCode || '').trim() },
    { label: 'Mahle', value: String(item.mahleCode || '').trim() },
    { label: 'Bosch', value: String(item.boschCode || '').trim() },
    { label: 'UFI', value: String(item.ufiCode || '').trim() },
  ].filter((entry) => entry.value)
}

const mapProductToListItem = (item: Product) => ({
  id: item.id,
  brand: item.brand || null,
  category: item.category || null,
  title: item.title,
  description: item.description,
  productCode: item.productCode,
  oemNumbers: item.oemNumbers || null,
  mannCode: item.mannCode || null,
  mahleCode: item.mahleCode || null,
  boschCode: item.boschCode || null,
  ufiCode: item.ufiCode || null,
  image: item.image || '/hero1.png',
})

const productImage = computed(() => product.value?.image || '/hero1.png')
const brandLogo = computed(() => getBrandLogo(product.value?.brand))
const referenceItems = computed(() => buildReferenceItems(product.value))

const galleryItems = computed(() => {
  const items = [{ id: 'image', kind: 'image' as const }]

  if (brandLogo.value) {
    items.push({ id: 'brand', kind: 'brand' as const })
  }

  items.push({ id: 'code', kind: 'code' as const })
  return items
})

const selectedGalleryItem = computed(
  () => galleryItems.value.find((item) => item.id === activeGalleryId.value) || galleryItems.value[0],
)

const specificationItems = computed(() => [
  { label: 'Marka', value: product.value?.brand || '-' },
  { label: 'Kategori', value: product.value?.category || '-' },
  { label: 'Ürün Kodu', value: product.value?.productCode || '-' },
  { label: 'OEM No', value: product.value?.oemNumbers || '-' },
  { label: 'Mann Kod', value: product.value?.mannCode || '-' },
  { label: 'Mahle Kod', value: product.value?.mahleCode || '-' },
  { label: 'Bosch Kod', value: product.value?.boschCode || '-' },
  { label: 'UFI Kod', value: product.value?.ufiCode || '-' },
])

const quickFacts = computed(() => [
  { label: 'Marka', value: product.value?.brand || '-' },
  { label: 'Kategori', value: product.value?.category || '-' },
  { label: 'Referans Sayısı', value: `${referenceItems.value.length} Kod` },
])

const overviewBullets = computed(() => {
  if (!product.value) return []

  const bullets = String(product.value.description || '')
    .split('.')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3)

  if (product.value.oemNumbers) {
    bullets.push(`OEM referansı: ${product.value.oemNumbers}.`)
  }

  if (product.value.mannCode || product.value.mahleCode || product.value.boschCode || product.value.ufiCode) {
    bullets.push('Muadil kod eşleştirmeleri ile teklif sürecini hızlandırabilirsiniz.')
  }

  return bullets.slice(0, 4)
})

const getSimilarityScore = (candidate: Product, current: Product) => {
  let score = 0

  if (normalize(candidate.category) && normalize(candidate.category) === normalize(current.category)) {
    score += 4
  }

  if (normalize(candidate.brand) && normalize(candidate.brand) === normalize(current.brand)) {
    score += 3
  }

  const currentCodes = [
    current.productCode,
    current.oemNumbers,
    current.mannCode,
    current.mahleCode,
    current.boschCode,
    current.ufiCode,
  ].map(normalize).filter(Boolean)

  const candidateCodes = [
    candidate.productCode,
    candidate.oemNumbers,
    candidate.mannCode,
    candidate.mahleCode,
    candidate.boschCode,
    candidate.ufiCode,
  ].map(normalize).filter(Boolean)

  if (candidateCodes.some((code) => currentCodes.includes(code))) {
    score += 2
  }

  return score
}

const sortByOrderAndTitle = (a: Product, b: Product) =>
  (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title, 'tr')

const similarProducts = computed(() => {
  if (!product.value) return []

  const current = product.value
  const candidates = allProducts.value.filter(
    (item) => item.id !== current.id && item.active !== false,
  )

  const ranked = candidates
    .map((item) => ({ item, score: getSimilarityScore(item, current) }))
    .sort((a, b) => b.score - a.score || sortByOrderAndTitle(a.item, b.item))

  const prioritized = ranked
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.item)

  if (prioritized.length >= 4) {
    return prioritized.slice(0, 4)
  }

  const usedIds = new Set(prioritized.map((item) => item.id))
  const fallback = candidates
    .filter((item) => !usedIds.has(item.id))
    .sort(sortByOrderAndTitle)
    .slice(0, 4 - prioritized.length)

  return [...prioritized, ...fallback].slice(0, 4)
})

const toggleProductList = () => {
  if (!product.value) return

  if (isInList(product.value.id)) {
    removeProduct(product.value.id)
    return
  }

  addProduct(mapProductToListItem(product.value))
}

const loadProductDetail = async (id: string) => {
  loading.value = true
  error.value = false

  try {
    const [productResponse, productsResponse] = await Promise.all([
      $fetch(`http://localhost:4000/api/products/${id}`),
      $fetch('http://localhost:4000/api/products?active=true'),
    ])

    product.value = productResponse as Product
    allProducts.value = productsResponse as Product[]
    activeGalleryId.value = 'image'
    activeTab.value = 'specs'

    if (!product.value) {
      error.value = true
    }
  } catch {
    product.value = null
    allProducts.value = []
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  syncFromStorage()

  const id = route.params.id
  if (typeof id === 'string') {
    await loadProductDetail(id)
    return
  }

  loading.value = false
  error.value = true
})

watch(
  () => route.params.id,
  (nextId, previousId) => {
    if (typeof nextId !== 'string' || nextId === previousId) return
    void loadProductDetail(nextId)
  },
)
</script>

<style>
.product-detail-page {
  background: #fff;
}

.product-detail-content {
  padding: 2.5rem 0 4rem;
}

.detail-shell {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.detail-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.detail-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  color: #98a2b3;
  font-size: 0.8rem;
}

.detail-breadcrumb a {
  color: #667085;
  text-decoration: none;
}

.detail-breadcrumb a:hover,
.detail-back-link:hover,
.related-all-link:hover,
.resource-action-link:hover {
  color: #c1121f;
}

.detail-back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: #111827;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.detail-status {
  padding: 1rem 0;
  color: #667085;
}

.detail-status-error {
  color: #b42318;
}

.detail-showcase {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 3rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid #eceff3;
}

.gallery-panel {
  flex: 1 1 540px;
  min-width: 0;
}

.gallery-stage {
  min-height: 520px;
  background: #f7f7f8;
  overflow: hidden;
}

.gallery-stage-frame,
.gallery-stage-alt {
  width: 100%;
  height: 100%;
}

.gallery-main-image {
  display: block;
  width: 100%;
  min-height: 520px;
  object-fit: cover;
}

.gallery-stage-alt {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.gallery-brand-stage,
.gallery-code-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
}

.gallery-brand-logo {
  width: auto;
  max-width: 180px;
  height: 56px;
  object-fit: contain;
}

.gallery-brand-stage strong,
.gallery-code-stage strong {
  color: #101828;
  font-size: 1.35rem;
  font-weight: 800;
}

.gallery-brand-stage span,
.gallery-code-stage p {
  margin: 0;
  color: #667085;
}

.gallery-code-label {
  color: #c1121f;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.gallery-thumbs {
  display: flex;
  gap: 0.8rem;
  margin-top: 1rem;
  overflow-x: auto;
  padding-bottom: 0.3rem;
}

.gallery-thumb {
  position: relative;
  width: 80px;
  height: 80px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.gallery-thumb::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: -0.35rem;
  left: 0;
  height: 2px;
  background: transparent;
}

.gallery-thumb.active {
  opacity: 1;
}

.gallery-thumb.active::after {
  background: #c1121f;
}

.gallery-thumb-image,
.gallery-thumb-logo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-thumb-logo {
  object-fit: contain;
}

.gallery-thumb-code {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: #344054;
  font-size: 0.72rem;
  font-weight: 800;
  line-height: 1.3;
  text-align: center;
  background: #f7f7f8;
}

.detail-panel {
  flex: 1 1 380px;
  min-width: 0;
  padding-top: 0.5rem;
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.detail-stock-badge {
  color: #c1121f;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.detail-sku {
  color: #98a2b3;
  font-size: 0.78rem;
  font-weight: 600;
}

.detail-title {
  margin: 0 0 1rem;
  color: #101828;
  font-size: clamp(2rem, 4vw, 3.15rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.04em;
}

.detail-description {
  margin: 0;
  color: #475467;
  font-size: 1rem;
  line-height: 1.8;
}

.detail-tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.15rem;
}

.detail-tag {
  color: #667085;
  font-size: 0.84rem;
  font-weight: 700;
}

.detail-tag-accent {
  color: #c1121f;
}

.detail-meta-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 2.5rem;
  margin-top: 1.5rem;
  padding: 1.1rem 0;
  border-top: 1px solid #eceff3;
  border-bottom: 1px solid #eceff3;
}

.detail-meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 120px;
}

.detail-meta-item span {
  color: #98a2b3;
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.detail-meta-item strong {
  color: #111827;
  font-size: 1rem;
  font-weight: 800;
}

.detail-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}

.detail-primary-button,
.detail-secondary-button {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.9rem 0;
  border: none;
  background: transparent;
  font-size: 0.95rem;
  font-weight: 800;
}

.detail-primary-button {
  color: #c1121f;
}

.detail-primary-button.active {
  color: #111827;
}

.detail-secondary-button {
  color: #111827;
  text-decoration: none;
}

.detail-support-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem 1.4rem;
  margin-top: 1rem;
  color: #667085;
  font-size: 0.82rem;
}

.detail-support-row span {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.detail-support-row i {
  color: #c1121f;
}

.detail-tabs-section {
  padding-top: 0.2rem;
}

.detail-tab-buttons {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  border-bottom: 1px solid #eceff3;
}

.detail-tab-button {
  padding: 0 0 0.9rem;
  border: none;
  background: transparent;
  color: #667085;
  font-size: 0.9rem;
  font-weight: 700;
}

.detail-tab-button.active {
  color: #c1121f;
  box-shadow: inset 0 -2px 0 #c1121f;
}

.detail-tab-panel {
  padding-top: 1.5rem;
}

.detail-flow {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem 3rem;
}

.detail-block {
  flex: 1 1 340px;
  min-width: 0;
}

.detail-block-wide {
  flex-basis: 100%;
}

.detail-block h2 {
  margin: 0 0 1rem;
  color: #111827;
  font-size: 1.15rem;
  font-weight: 800;
}

.spec-list,
.reference-list {
  border-top: 1px solid #eceff3;
}

.spec-row,
.reference-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.9rem 0;
  border-bottom: 1px solid #eceff3;
}

.spec-row span,
.reference-row span {
  color: #667085;
  font-size: 0.84rem;
}

.spec-row strong,
.reference-row strong {
  color: #111827;
  font-size: 0.9rem;
  font-weight: 800;
  text-align: right;
}

.overview-list {
  margin: 0;
  padding-left: 1.1rem;
  color: #475467;
}

.overview-list li + li {
  margin-top: 0.7rem;
}

.detail-paragraph {
  margin: 0;
  color: #475467;
  line-height: 1.85;
  white-space: pre-line;
}

.resource-actions {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.resource-action-link {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: #111827;
  font-weight: 700;
  text-decoration: none;
}

.resource-action-link i {
  color: #c1121f;
}

.detail-muted {
  margin: 0;
  color: #667085;
}

.related-products-section {
  padding-top: 2rem;
  border-top: 1px solid #eceff3;
}

.related-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
}

.related-section-chip {
  display: inline-block;
  margin-bottom: 0.35rem;
  color: #c1121f;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.related-section-head h2 {
  margin: 0;
  color: #111827;
  font-size: 1.2rem;
  font-weight: 800;
}

.related-all-link {
  color: #111827;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
}

.related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.related-item {
  flex: 1 1 220px;
  min-width: 220px;
  max-width: 280px;
  color: inherit;
  text-decoration: none;
}

.related-media {
  aspect-ratio: 4 / 3;
  background: #f7f7f8;
  margin-bottom: 0.85rem;
  overflow: hidden;
}

.related-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.related-body {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.related-code {
  color: #98a2b3;
  font-size: 0.74rem;
  font-weight: 800;
}

.related-body h3 {
  margin: 0;
  color: #111827;
  font-size: 0.98rem;
  font-weight: 800;
  line-height: 1.4;
}

.related-body p {
  margin: 0;
  color: #667085;
  font-size: 0.84rem;
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 991px) {
  .detail-showcase {
    gap: 2rem;
  }

  .gallery-stage,
  .gallery-main-image {
    min-height: 420px;
  }
}

@media (max-width: 767px) {
  .product-detail-content {
    padding: 1.6rem 0 3rem;
  }

  .detail-title {
    font-size: clamp(1.8rem, 9vw, 2.4rem);
  }

  .gallery-stage,
  .gallery-main-image {
    min-height: 320px;
  }

  .detail-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .spec-row,
  .reference-row {
    flex-direction: column;
    gap: 0.25rem;
  }

  .spec-row strong,
  .reference-row strong {
    text-align: left;
  }

  .related-item {
    max-width: none;
  }
}
</style>
