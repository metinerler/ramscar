<template>
  <div>

    <!-- Hero Section -->
    <section class="page-hero-standard">
      <div class="hero-bg" style="background-image: url('/g2.jpg');"></div>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <p class="hero-tag"><i class="bi bi-journal-richtext me-2"></i>Blog & Rehberler</p>
            <h1 class="display-3 fw-bold text-white mb-3">Blog & Haberler</h1>
            <p class="lead text-white-75 mb-4">
              Otomotiv filtre sektöründeki gelişmeler, teknik rehberler ve
              ürün bilgileri için güncel içeriklerimizi takip edin.
            </p>
            <div class="hero-badges">
              <span class="hero-badge"><i class="bi bi-lightning-fill me-1"></i>Güncel İçerik</span>
              <span class="hero-badge"><i class="bi bi-book-half me-1"></i>Teknik Rehberler</span>
              <span class="hero-badge"><i class="bi bi-newspaper me-1"></i>Sektör Haberleri</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Listesi -->
    <section class="blog-list">
      <div class="container">

        <!-- Kategoriler -->
        <div class="categories-wrap mb-5">
          <div class="d-flex flex-wrap gap-2 justify-content-center">
            <button
              v-for="cat in categoryOptions"
              :key="cat.key"
              :class="['cat-pill', selectedCategory === cat.key ? 'active' : '']"
              @click="selectedCategory = cat.key; currentPage = 1"
            >
              <i :class="`bi bi-${cat.icon} me-1`"></i>{{ cat.label }}
            </button>
          </div>
        </div>

        <!-- Yükleniyor -->
        <div v-if="loading" class="blog-loading">
          <div class="spinner"></div>
          <span>İçerikler yükleniyor...</span>
        </div>

        <!-- Blog yok -->
        <div v-else-if="filteredPosts.length === 0" class="blog-empty">
          <i class="bi bi-journals"></i>
          <h4>Henüz içerik bulunmuyor</h4>
          <p>Bu kategoride henüz yazı yayınlanmamış.</p>
        </div>

        <!-- Blog Kartları -->
        <div v-else class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="post in paginatedPosts" :key="post.id">
            <article class="blog-card">
              <div class="blog-card-img">
                <img :src="post.image || '/hero1.png'" :alt="post.title">
                <span class="blog-category-badge" :style="{ background: getCategoryColor(post.category) }">
                  {{ post.category }}
                </span>
              </div>
              <div class="blog-card-body">
                <div class="blog-meta">
                  <span><i class="bi bi-calendar3 me-1"></i>{{ post.date }}</span>
                  <span><i class="bi bi-clock me-1"></i>{{ post.readTime }} dk okuma</span>
                </div>
                <h5 class="blog-title">
                  <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
                </h5>
                <p class="blog-excerpt">{{ post.excerpt }}</p>
                <NuxtLink :to="`/blog/${post.slug}`" class="blog-read-more">
                  Devamını Oku <i class="bi bi-arrow-right ms-1"></i>
                </NuxtLink>
              </div>
            </article>
          </div>
        </div>

        <!-- Pagination -->
        <nav v-if="totalPages > 1" class="mt-5">
          <ul class="pagination justify-content-center">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <a class="page-link" href="#" @click.prevent="currentPage--"><i class="bi bi-chevron-left"></i></a>
            </li>
            <li class="page-item" v-for="page in totalPages" :key="page" :class="{ active: currentPage === page }">
              <a class="page-link" href="#" @click.prevent="currentPage = page">{{ page }}</a>
            </li>
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <a class="page-link" href="#" @click.prevent="currentPage++"><i class="bi bi-chevron-right"></i></a>
            </li>
          </ul>
        </nav>

      </div>
    </section>

    <!-- E-Bülten -->
    <section class="newsletter-band">
      <div class="container">
        <div class="newsletter-inner">
          <div class="newsletter-text">
            <h3 class="fw-bold mb-1">Güncel Kalmak İster misiniz?</h3>
            <p class="mb-0 opacity-75">Sektör haberleri ve teknik içerikler için e-bültenimize abone olun.</p>
          </div>
          <form class="newsletter-form" @submit.prevent>
            <div class="input-group">
              <input type="email" class="form-control" placeholder="E-posta adresiniz" required>
              <button class="btn btn-light fw-semibold" type="submit" style="color:#c1121f;">Abone Ol</button>
            </div>
          </form>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const categoryOptions = ref([
  { key: 'Tümü',    label: 'Tümü',       icon: 'bookmark',          color: '#1a1a1a' },
  { key: 'Teknik',  label: 'Teknik',      icon: 'gear-fill',         color: '#c1121f' },
  { key: 'Bilgi',   label: 'Bilgi',       icon: 'lightbulb-fill',    color: '#e67e22' },
  { key: 'Tedarik', label: 'Tedarik',     icon: 'truck',             color: '#27ae60' },
  { key: 'Haber',   label: 'Haber',       icon: 'newspaper',         color: '#2980b9' },
])
const selectedCategory = ref('Tümü')
const currentPage = ref(1)
const postsPerPage = 9
const blogPosts = ref<any[]>([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const response = await $fetch('http://localhost:4000/api/blog')
    blogPosts.value = response as any[]
  } catch {
    blogPosts.value = []
  } finally {
    loading.value = false
  }
})

const filteredPosts = computed(() =>
  selectedCategory.value === 'Tümü'
    ? blogPosts.value
    : blogPosts.value.filter(p => p.category === selectedCategory.value)
)

const totalPages = computed(() => Math.ceil(filteredPosts.value.length / postsPerPage))

const paginatedPosts = computed(() => {
  const start = (currentPage.value - 1) * postsPerPage
  return filteredPosts.value.slice(start, start + postsPerPage)
})

const getCategoryColor = (categoryName: string) => {
  const cat = categoryOptions.value.find(c => c.label === categoryName)
  return cat ? cat.color : '#1a1a1a'
}
</script>

<style scoped>
/* ── Hero ── */
.page-hero-standard { position: relative; min-height: 420px; display: flex; align-items: center; }
.hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; background-attachment: fixed; }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(193,18,31,0.45) 100%); }
.hero-content { position: relative; z-index: 2; padding: 5rem 0 4rem; }
.hero-tag { display: inline-block; color: rgba(255,255,255,0.7); font-size: 0.85rem; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 1rem; }
.text-white-75 { color: rgba(255,255,255,0.78); }
.hero-badges { display: flex; justify-content: center; gap: 0.6rem; flex-wrap: wrap; }
.hero-badge { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3); color: white; padding: 0.35rem 0.9rem; border-radius: 999px; font-size: 0.85rem; backdrop-filter: blur(6px); }

/* ── Blog List ── */
.blog-list { padding: 4rem 0 2rem; }
.cat-pill {
  padding: 0.45rem 1.1rem; border-radius: 999px;
  border: 1.5px solid #e0e0e0; background: white;
  color: #555; font-size: 0.88rem; font-weight: 500; cursor: pointer;
  transition: all 0.2s;
}
.cat-pill:hover { border-color: #c1121f; color: #c1121f; }
.cat-pill.active { background: #c1121f; border-color: #c1121f; color: white; }

/* Loading / Empty */
.blog-loading, .blog-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 5rem 0; gap: 1rem; color: #888; }
.spinner { width: 28px; height: 28px; border: 3px solid #eee; border-top-color: #c1121f; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.blog-empty i { font-size: 3rem; color: #ddd; }
.blog-empty h4 { color: #444; margin: 0; }

/* Blog Card */
.blog-card { background: white; border-radius: 16px; border: 1.5px solid #ececec; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.04); transition: box-shadow 0.25s, border-color 0.25s, transform 0.25s; height: 100%; display: flex; flex-direction: column; }
.blog-card:hover { border-color: #c1121f; box-shadow: 0 12px 32px rgba(193,18,31,0.12); transform: translateY(-5px); }
.blog-card-img { position: relative; overflow: hidden; height: 200px; }
.blog-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
.blog-card:hover .blog-card-img img { transform: scale(1.05); }
.blog-category-badge { position: absolute; top: 12px; left: 12px; color: white; font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.75rem; border-radius: 999px; }
.blog-card-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
.blog-meta { display: flex; gap: 1rem; font-size: 0.8rem; color: #999; }
.blog-title { font-size: 1rem; font-weight: 600; margin: 0; line-height: 1.45; }
.blog-title a { color: #1a1a1a; text-decoration: none; transition: color 0.2s; }
.blog-title a:hover { color: #c1121f; }
.blog-excerpt { font-size: 0.88rem; color: #666; margin: 0; line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.blog-read-more { margin-top: auto; color: #c1121f; font-size: 0.88rem; font-weight: 600; text-decoration: none; transition: gap 0.2s; }
.blog-read-more:hover { color: #a00f1a; }

/* Pagination */
.page-link { color: #c1121f; border-color: #e0e0e0; }
.page-item.active .page-link { background: #c1121f; border-color: #c1121f; color: white; }
.page-link:hover { color: #a00f1a; }

/* Newsletter */
.newsletter-band { background: #1a1a1a; padding: 4rem 0; }
.newsletter-inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
.newsletter-text h3 { color: white; margin: 0; }
.newsletter-text p { color: rgba(255,255,255,0.6); }
.newsletter-form { min-width: 320px; flex: 1; max-width: 420px; }
.newsletter-form .form-control { border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.08); color: white; }
.newsletter-form .form-control::placeholder { color: rgba(255,255,255,0.45); }
</style>

