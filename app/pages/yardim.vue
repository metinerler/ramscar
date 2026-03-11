<template>
  <div class="help-center-page">
    <section class="help-center-shell">
      <div class="container">
        <div class="help-layout">
          <aside class="help-sidebar">
            <div class="help-sidebar-card">
              <span class="help-sidebar-label">Yardim Merkezi</span>
              <h1 class="help-sidebar-title">Ana Basliklar</h1>

              <div class="help-sidebar-list">
                <button
                  v-for="category in helpCategories"
                  :key="category.id"
                  type="button"
                  class="help-category-btn"
                  :class="{ active: category.id === activeCategoryId }"
                  @click="setCategory(category.id)"
                >
                  <span class="help-category-copy">
                    <i :class="`bi ${category.icon}`"></i>
                    <span>{{ category.title }}</span>
                  </span>
                  <i class="bi bi-chevron-right"></i>
                </button>
              </div>

              

              <div class="help-support-card">
                <div class="help-support-top">
                  <h2>RAMSCAR Destek</h2>
                  <p>
                    OEM uyumu, siparis akisi ve
                    teknik belge talepleri icin destek alin.
                  </p>
                </div>
                <div class="help-support-actions">
                  <button type="button" class="help-support-secondary">
                    <i class="bi bi-telephone"></i>
                    <span>Destek Hatti</span>
                  </button>
                  <button type="button" class="help-support-primary">
                    <span class="help-support-primary-icon">
                      <i class="bi bi-tools"></i>
                    </span>
                    <span class="help-support-primary-copy">Teknik Talep Ac</span>
                    <i class="bi bi-arrow-up-right help-support-primary-arrow"></i>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <div class="help-content">
            <div class="help-content-card">
              <div class="help-search-area">
                <label class="help-search-box">
                  <i class="bi bi-search"></i>
                  <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Secili ana baslik icinde arayin..."
                  >
                </label>

                <div class="help-tag-row">
                  <span class="help-tag-label">Populer:</span>
                  <button
                    v-for="tag in popularTags"
                    :key="tag"
                    type="button"
                    class="help-tag-chip"
                    :class="{ active: activeTag === tag }"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </button>
                </div>
              </div>

              <div class="help-breadcrumb-row">
                <div class="help-breadcrumb">
                  <NuxtLink to="/">Ana Sayfa</NuxtLink>
                  <span>/</span>
                  <span>Yardim Merkezi</span>
                </div>
                <span class="help-result-count">{{ displayResultCount }} sonuc</span>
              </div>

              <div class="help-heading">
                <div>
                  <h2>{{ activeCategory.title }}</h2>
                  <p>{{ activeCategory.description }}</p>
                </div>
              </div>

              <div class="help-section-tabs">
                <button
                  v-for="section in activeCategory.sections"
                  :key="section.id"
                  type="button"
                  class="help-section-tab"
                  :class="{ active: section.id === activeSectionId }"
                  @click="setSection(section.id)"
                >
                  {{ section.title }}
                </button>
              </div>

              <div class="help-section-intro">
                <h3>{{ activeSection.title }}</h3>
                <p>{{ activeSection.description }}</p>
              </div>

              <div v-if="filteredFaqs.length" class="help-accordion">
                <article
                  v-for="faq in filteredFaqs"
                  :key="faq.id"
                  class="help-faq-item"
                  :class="{ open: openFaqId === faq.id }"
                >
                  <button
                    type="button"
                    class="help-faq-trigger"
                    @click="toggleFaq(faq.id)"
                  >
                    <span>{{ faq.question }}</span>
                    <i
                      class="bi"
                      :class="openFaqId === faq.id ? 'bi-dash-lg' : 'bi-plus-lg'"
                    ></i>
                  </button>

                  <div v-if="openFaqId === faq.id" class="help-faq-body">
                    <p>{{ faq.answer }}</p>

                    <div class="help-faq-tags">
                      <span
                        v-for="tag in faq.tags"
                        :key="tag"
                        class="help-faq-tag"
                      >
                        {{ tag }}
                      </span>
                    </div>
                  </div>
                </article>
              </div>

              <div v-else class="help-empty-state">
                <i class="bi bi-search-heart"></i>
                <h3>Sonuc bulunamadi</h3>
                <p>
                  Arama ifadenizi sadeleştirip tekrar deneyin veya soldaki farkli bir
                  ana basliga gecin.
                </p>
                <button type="button" class="help-reset-btn" @click="resetFilters">
                  Filtreleri Temizle
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <NuxtLink to="/yardim" class="help-float-button">
      <i class="bi bi-headset"></i>
      <span>Destek Al</span>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

definePageMeta({
  layout: 'help-center',
})

useHead({
  title: 'Yardim Merkezi | RAMSCAR',
})

interface HelpFaq {
  id: string
  question: string
  answer: string
  tags: string[]
}

interface HelpSection {
  id: string
  title: string
  description: string
  faqs: HelpFaq[]
}

interface HelpCategory {
  id: string
  title: string
  icon: string
  description: string
  resultCount?: number
  sections: HelpSection[]
}

interface HelpQuickLink {
  label: string
  to: string
}

interface HelpSectionSeed {
  id: string
  title: string
  description: string
  tags: string[]
  overview: string
  input: string
  process: string
  timeline: string
  revision: string
  documents: string
  followup: string
  issues: string
  scope: string
  owner: string
}

interface HelpCategorySeed {
  id: string
  title: string
  icon: string
  description: string
  sections: HelpSectionSeed[]
}

interface HelpFaqTemplate {
  key: string
  tags: string[]
  question: (section: HelpSectionSeed) => string
  answer: (section: HelpSectionSeed) => string
}

const helpQuickLinks: HelpQuickLink[] = [
  { label: 'Urun Katalogu', to: '/urunler' },
  { label: 'Kurumsal Yapi', to: '/hakkimizda' },
  { label: 'Hizmetler', to: '/hizmetler' },
  { label: 'Iletisim', to: '/iletisim' },
]

const faqTemplates: HelpFaqTemplate[] = [
  {
    key: 'overview',
    tags: ['genel', 'temel bilgi'],
    question: (section) => `${section.title} nedir?`,
    answer: (section) => section.overview,
  },
  {
    key: 'input',
    tags: ['hazirlik', 'bilgi'],
    question: (section) => `${section.title} icin hangi bilgileri once hazirlamaliyim?`,
    answer: (section) => section.input,
  },
  {
    key: 'process',
    tags: ['surec', 'adim'],
    question: (section) => `${section.title} sureci nasil ilerler?`,
    answer: (section) => section.process,
  },
  {
    key: 'timeline',
    tags: ['sure', 'planlama'],
    question: (section) => `${section.title} ortalama ne kadar surer?`,
    answer: (section) => section.timeline,
  },
  {
    key: 'revision',
    tags: ['revizyon', 'degisiklik'],
    question: (section) => `${section.title} kaydi sonradan guncellenebilir mi?`,
    answer: (section) => section.revision,
  },
  {
    key: 'documents',
    tags: ['belge', 'kod'],
    question: (section) => `${section.title} icin hangi belge, kod veya referanslar gerekir?`,
    answer: (section) => section.documents,
  },
  {
    key: 'followup',
    tags: ['takip', 'bildirim'],
    question: (section) => `${section.title} durumunu nasil takip edebilirim?`,
    answer: (section) => section.followup,
  },
  {
    key: 'issues',
    tags: ['sorun', 'uyari'],
    question: (section) => `${section.title} sirasinda en sik hangi durumlarla karsilasiliyor?`,
    answer: (section) => section.issues,
  },
  {
    key: 'scope',
    tags: ['inceleme', 'kontrol'],
    question: (section) => `${section.title} hangi durumlarda detayli incelemeye alinir?`,
    answer: (section) => section.scope,
  },
  {
    key: 'owner',
    tags: ['destek', 'yonlendirme'],
    question: (section) => `${section.title} icin hangi ekiple iletisime gecmeliyim?`,
    answer: (section) => section.owner,
  },
]

const buildSectionFaqs = (section: HelpSectionSeed): HelpFaq[] => {
  return faqTemplates.map((template, index) => ({
    id: `${section.id}-${index + 1}`,
    question: template.question(section),
    answer: template.answer(section),
    tags: Array.from(new Set([...section.tags, ...template.tags])).slice(0, 5),
  }))
}

const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: apiCategories } = await useAsyncData('help-categories', () =>
  $fetch<any[]>(`${apiBase}/help/categories`)
)

const helpCategorySeeds: HelpCategorySeed[] = (apiCategories.value ?? [])
  .sort((a: any, b: any) => a.order - b.order)
  .map((cat: any) => ({
    id: cat.id,
    title: cat.title,
    icon: cat.icon,
    description: cat.description || '',
    sections: (cat.sections ?? [])
      .filter((s: any) => s.active !== false)
      .sort((a: any, b: any) => a.order - b.order)
      .map((s: any) => ({
        id: s.id,
        title: s.title,
        description: s.description || '',
        tags: Array.isArray(s.tags) ? s.tags : [],
        overview: s.overview || '',
        input: s.input || '',
        process: s.process || '',
        timeline: s.timeline || '',
        revision: s.revision || '',
        documents: s.documents || '',
        followup: s.followup || '',
        issues: s.issues || '',
        scope: s.scope || '',
        owner: s.owner || '',
      })),
  }))

const helpCategories: HelpCategory[] = helpCategorySeeds.map((category) => ({
  id: category.id,
  title: category.title,
  icon: category.icon,
  description: category.description,
  resultCount: category.sections.length * faqTemplates.length,
  sections: category.sections.map((section) => ({
    id: section.id,
    title: section.title,
    description: section.description,
    faqs: buildSectionFaqs(section),
  })),
}))

const searchQuery = ref('')
const activeTag = ref('')
const activeCategoryId = ref(helpCategories[0].id)
const activeSectionId = ref(helpCategories[0].sections[0].id)
const openFaqId = ref(helpCategories[0].sections[0].faqs[0].id)

const normalize = (value: string) => value.toLocaleLowerCase('tr-TR')

const activeCategory = computed(() => {
  return helpCategories.find((category) => category.id === activeCategoryId.value) ?? helpCategories[0]
})

const activeSection = computed(() => {
  return activeCategory.value.sections.find((section) => section.id === activeSectionId.value)
    ?? activeCategory.value.sections[0]
})

const popularTags = computed(() => {
  const tags = new Set<string>()
  for (const section of activeCategory.value.sections) {
    for (const faq of section.faqs) {
      for (const tag of faq.tags) {
        tags.add(tag)
      }
    }
  }
  return Array.from(tags).slice(0, 10)
})

const matchesFaq = (faq: HelpFaq) => {
  const query = normalize(searchQuery.value.trim())
  const haystack = normalize([faq.question, faq.answer, ...faq.tags].join(' '))
  const queryMatch = !query || haystack.includes(query)
  const tagMatch = !activeTag.value || faq.tags.includes(activeTag.value)
  return queryMatch && tagMatch
}

const filteredFaqs = computed(() => {
  return activeSection.value.faqs.filter(matchesFaq)
})

const categoryResultCount = computed(() => {
  return activeCategory.value.sections.reduce((count, section) => {
    return count + section.faqs.filter(matchesFaq).length
  }, 0)
})

const displayResultCount = computed(() => {
  if (searchQuery.value.trim() || activeTag.value) {
    return categoryResultCount.value
  }

  return activeCategory.value.resultCount ?? categoryResultCount.value
})

const setCategory = (categoryId: string) => {
  const category = helpCategories.find((item) => item.id === categoryId)
  if (!category) return

  activeCategoryId.value = categoryId
  activeSectionId.value = category.sections[0].id
  activeTag.value = ''
  searchQuery.value = ''
}

const setSection = (sectionId: string) => {
  activeSectionId.value = sectionId
}

const toggleTag = (tag: string) => {
  activeTag.value = activeTag.value === tag ? '' : tag

  if (!activeTag.value) return

  const nextSection = activeCategory.value.sections.find((section) =>
    section.faqs.some((faq) => faq.tags.includes(activeTag.value)),
  )

  if (nextSection) {
    activeSectionId.value = nextSection.id
  }
}

const toggleFaq = (faqId: string) => {
  openFaqId.value = openFaqId.value === faqId ? '' : faqId
}

const resetFilters = () => {
  searchQuery.value = ''
  activeTag.value = ''
  activeSectionId.value = activeCategory.value.sections[0].id
}

watch(
  () => [activeCategoryId.value, activeSectionId.value, searchQuery.value, activeTag.value],
  () => {
    openFaqId.value = filteredFaqs.value[0]?.id ?? ''
  },
)
</script>

<style scoped>
.help-center-page {
  --help-accent: #d31224;
  --help-accent-dark: #9f0f1c;
  --help-accent-soft: #fff3f4;
  --help-accent-soft-strong: #ffe6e9;
  --help-accent-border: #f0c3c8;
  --help-border: #e4e7ec;
  --help-panel: #ffffff;
  --help-muted: #697386;
  background:
    radial-gradient(circle at top left, rgba(211, 18, 36, 0.05), transparent 28%),
    linear-gradient(180deg, #f7f8fb 0%, #f3f4f8 100%);
  font-size: 0.91rem;
}

.help-center-shell {
  padding: 5.8rem 0 2.4rem;
}

.help-center-shell :deep(.container) {
  max-width: 1500px;
}

.help-layout {
  display: flex;
  gap: 0.82rem;
  align-items: flex-start;
}

.help-sidebar {
  flex: 0 0 288px;
  position: sticky;
  top: 4.85rem;
  align-self: flex-start;
}

.help-content {
  flex: 1 1 auto;
  min-width: 0;
  max-width: 1080px;
  margin: 0 auto;
}

.help-sidebar-card,
.help-content-card {
  border: 1px solid var(--help-border);
  border-radius: 26px;
  background: var(--help-panel);
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.045);
  backdrop-filter: none;
}

.help-sidebar-card {
  display: flex;
  flex-direction: column;
  min-height: 660px;
  max-height: none;
  overflow: visible;
  padding: 0.78rem;
  background: linear-gradient(180deg, #ffffff 0%, #fff8f8 100%);
}

.help-sidebar-card::-webkit-scrollbar {
  width: 8px;
}

.help-sidebar-card::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: #ead0d4;
}

.help-sidebar-label {
  display: inline-block;
  margin-bottom: 0.34rem;
  color: var(--help-muted);
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.help-sidebar-title {
  margin-bottom: 0.68rem;
  color: #101828;
  font-size: 1.1rem;
  font-weight: 800;
}

.help-sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 0.34rem;
  padding-bottom: 0.7rem;
  margin-bottom: 0.7rem;
  border-bottom: 1px solid #ece7e8;
}

.help-category-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.62rem;
  width: 100%;
  min-height: 37px;
  padding: 0.46rem 0.62rem;
  border: 1px solid var(--help-border);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.92);
  color: #344054;
  text-align: left;
  transition: all 0.22s ease;
}

.help-category-btn:hover {
  border-color: #e6d3d6;
  background: #fffafb;
}

.help-category-btn.active {
  border-color: var(--help-accent-border);
  background: linear-gradient(180deg, var(--help-accent-soft) 0%, var(--help-accent-soft-strong) 100%);
  color: var(--help-accent);
  box-shadow: inset 0 0 0 1px rgba(211, 18, 36, 0.08);
}

.help-category-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  font-weight: 700;
  font-size: 0.72rem;
}

.help-category-copy i,
.help-category-btn > i {
  font-size: 0.72rem;
}



.help-quick-link {
  padding: 0;
  border: none;
  background: transparent;
  color: #344054;
  font-size: 0.7rem;
  font-weight: 700;
  text-align: left;
  transition: color 0.2s ease;
}

.help-quick-link:hover {
  color: var(--help-accent);
}

.help-support-card {
  margin-top: auto;
  padding: 0.68rem;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff5f6 0%, #fff1f2 100%);
  border: 1px solid #f2d3d8;
}

.help-support-top h2 {
  margin-bottom: 0.32rem;
  color: #101828;
  font-size: 0.8rem;
  font-weight: 800;
}

.help-support-top p {
  margin-bottom: 0.58rem;
  color: var(--help-muted);
  line-height: 1.45;
  font-size: 0.64rem;
}

.help-support-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.46rem;
}

.help-support-secondary,
.help-support-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 44px;
  padding: 0 0.72rem;
  border-radius: 14px;
  font-weight: 800;
  text-decoration: none;
  font-size: 0.64rem;
  line-height: 1;
  white-space: nowrap;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.help-support-secondary {
  border: 1px solid #edc8cd;
  background: rgba(255, 255, 255, 0.95);
  color: var(--help-accent);
}

.help-support-primary {
  justify-content: flex-start;
  gap: 0.42rem;
  border: 1px solid #e8dfe2;
  background: linear-gradient(180deg, #ffffff 0%, #fffafb 100%);
  color: #101828;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 18px rgba(15, 23, 42, 0.06);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    color 0.2s ease;
}

.help-support-primary-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: linear-gradient(180deg, #fff3f5 0%, #ffecef 100%);
  border: 1px solid #f4d7dc;
  color: var(--help-accent);
  flex: 0 0 auto;
  transition: transform 0.22s ease, background 0.22s ease, color 0.22s ease;
}

.help-support-primary i {
  font-size: 0.72rem;
}

.help-support-primary-copy {
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 900;
  letter-spacing: -0.01em;
  overflow: hidden;
  text-overflow: ellipsis;
}

.help-support-primary-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: #f8f4f5;
  border: 1px solid #efe3e6;
  color: #7b8798;
  font-size: 0.66rem;
  flex: 0 0 auto;
  transition: transform 0.22s ease, color 0.22s ease, background 0.22s ease, border-color 0.22s ease;
}

.help-support-secondary:hover {
  transform: translateY(-1px);
  border-color: #e1a6ae;
  background: #fffafb;
  color: var(--help-accent-dark);
}

.help-support-primary:hover {
  transform: translateY(-2px);
  border-color: #e5c8ce;
  background: linear-gradient(180deg, #ffffff 0%, #fff7f8 100%);
  color: #0f172a;
  box-shadow: 0 14px 26px rgba(15, 23, 42, 0.1);
}

.help-support-primary:hover .help-support-primary-icon {
  transform: translateY(-1px);
  background: linear-gradient(180deg, #ffedf0 0%, #ffe1e6 100%);
  color: #b51221;
}

.help-support-primary:hover .help-support-primary-copy {
  color: var(--help-accent);
}

.help-support-primary:hover .help-support-primary-arrow {
  transform: translateX(2px);
  background: #fff1f4;
  border-color: #f1cfd6;
  color: var(--help-accent);
}

.help-content-card {
  min-height: calc(100vh - 8.6rem);
  padding: 0.7rem 0.72rem 0.78rem;
  background: #ffffff;
}

.help-search-area {
  padding: 0 0 0.68rem;
  border-bottom: 1px solid #ece7e8;
}

.help-search-box {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 37px;
  padding: 0 0.65rem;
  border: 1px solid var(--help-border);
  border-radius: 12px;
  background: #fff;
}

.help-search-box i {
  color: #9aa7bb;
  font-size: 0.76rem;
}

.help-search-box input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding-left: 0.48rem;
  color: #101828;
  font-size: 0.74rem;
  font-weight: 600;
}

.help-search-box input::placeholder {
  color: #9aa7bb;
  font-weight: 500;
}

.help-tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.28rem;
  margin-top: 0.48rem;
}

.help-tag-label {
  color: var(--help-muted);
  font-weight: 700;
  font-size: 0.68rem;
}

.help-tag-chip,
.help-faq-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 21px;
  padding: 0 0.46rem;
  border: 1px solid var(--help-border);
  border-radius: 999px;
  background: #fff;
  color: #556278;
  font-size: 0.6rem;
  font-weight: 700;
}

.help-tag-chip.active {
  border-color: var(--help-accent-border);
  background: var(--help-accent-soft);
  color: var(--help-accent);
}

.help-breadcrumb-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.64rem 0 0.24rem;
}

.help-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
  color: #98a2b3;
  font-weight: 600;
  font-size: 0.68rem;
}

.help-breadcrumb a {
  color: #667085;
}

.help-result-count {
  color: var(--help-muted);
  font-size: 0.7rem;
  font-weight: 800;
}

.help-heading {
  padding-bottom: 0.56rem;
}

.help-heading h2 {
  margin-bottom: 0.34rem;
  color: #101828;
  font-size: clamp(1.46rem, 1.72vw, 1.76rem);
  font-weight: 900;
  line-height: 1.02;
}

.help-heading p {
  max-width: 720px;
  margin-bottom: 0;
  color: var(--help-muted);
  font-size: 0.72rem;
}

.help-section-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.28rem;
  margin-bottom: 0.56rem;
}

.help-section-tab {
  min-height: 28px;
  padding: 0 0.62rem;
  border: 1px solid var(--help-border);
  border-radius: 10px;
  background: #fff;
  color: #4b5871;
  font-weight: 800;
  font-size: 0.68rem;
  transition: all 0.2s ease;
}

.help-section-tab.active {
  border-color: var(--help-accent-border);
  background: var(--help-accent-soft);
  color: var(--help-accent);
}

.help-section-intro {
  padding: 0.6rem 0.68rem;
  margin-bottom: 0.52rem;
  border: 1px solid #f1d8dc;
  border-radius: 13px;
  background: linear-gradient(180deg, #fffafa 0%, #fff5f6 100%);
}

.help-section-intro h3 {
  margin-bottom: 0.22rem;
  color: #101828;
  font-size: 0.84rem;
  font-weight: 800;
}

.help-section-intro p {
  margin-bottom: 0;
  color: var(--help-muted);
  font-size: 0.68rem;
}

.help-accordion {
  display: flex;
  flex-direction: column;
  gap: 0.34rem;
}

.help-faq-item {
  border: 1px solid var(--help-border);
  border-radius: 12px;
  background: #fff;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.help-faq-item.open {
  border-color: var(--help-accent-border);
  box-shadow: 0 0 0 1px rgba(211, 18, 36, 0.04);
}

.help-faq-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.82rem;
  width: 100%;
  min-height: 36px;
  padding: 0.54rem 0.64rem;
  border: none;
  background: transparent;
  color: #101828;
  font-size: 0.72rem;
  font-weight: 800;
  text-align: left;
}

.help-faq-trigger i {
  color: #98a2b3;
  font-size: 0.68rem;
}

.help-faq-item.open .help-faq-trigger i {
  color: var(--help-accent);
}

.help-faq-body {
  padding: 0 0.64rem 0.66rem;
}

.help-faq-body p {
  margin-bottom: 0.4rem;
  color: #4f5d75;
  line-height: 1.62;
  font-size: 0.68rem;
}

.help-faq-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.44rem;
}

.help-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  padding: 2.4rem 1rem;
  text-align: center;
}

.help-empty-state i {
  color: var(--help-accent);
  font-size: 2rem;
}

.help-empty-state h3 {
  margin-bottom: 0;
  color: #101828;
  font-size: 1.12rem;
  font-weight: 800;
}

.help-empty-state p {
  max-width: 520px;
  margin-bottom: 0.3rem;
  color: #667085;
}

.help-reset-btn {
  min-height: 36px;
  padding: 0 0.9rem;
  border: 1px solid var(--help-accent-border);
  border-radius: 14px;
  background: var(--help-accent-soft);
  color: var(--help-accent);
  font-weight: 800;
}

.help-float-button {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 50;
  display: inline-flex;
  align-items: center;
  gap: 0.46rem;
  min-height: 36px;
  padding: 0 0.74rem;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--help-accent) 0%, var(--help-accent-dark) 100%);
  color: #fff;
  font-weight: 800;
  font-size: 0.68rem;
  box-shadow: 0 18px 34px rgba(211, 18, 36, 0.24);
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.help-float-button:hover {
  transform: translateY(-1px);
  background: linear-gradient(135deg, #c01021 0%, #8e0d19 100%);
  box-shadow: 0 20px 34px rgba(211, 18, 36, 0.28);
}

@media (max-width: 1199px) {
  .help-layout {
    flex-direction: column;
  }

  .help-sidebar {
    width: 100%;
    flex: 0 0 auto;
    position: static;
  }

  .help-sidebar-card {
    min-height: auto;
    max-height: none;
    overflow: visible;
  }

  .help-content-card {
    min-height: auto;
  }
}

@media (max-width: 991px) {
  .help-center-shell {
    padding: 6.7rem 0 3rem;
  }

  .help-sidebar-title {
    font-size: 1.45rem;
  }

  .help-heading h2 {
    font-size: 2.15rem;
  }
}

@media (max-width: 767px) {
  .help-center-shell {
    padding: 6.05rem 0 2.5rem;
  }

  .help-sidebar-card,
  .help-content-card {
    padding: 1rem;
    border-radius: 22px;
  }

  .help-breadcrumb-row {
    align-items: flex-start;
    flex-direction: column;
  }

  .help-support-actions {
    grid-template-columns: 1fr;
  }

  .help-faq-trigger {
    padding: 1rem;
    font-size: 1rem;
  }

  .help-faq-body {
    padding: 0 1rem 1rem;
  }

  .help-float-button {
    right: 0.9rem;
    bottom: 0.9rem;
  }
}
</style>
