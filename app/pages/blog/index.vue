<template>
  <div>
    <!-- Hero Section -->
    <section 
      class="page-hero position-relative overflow-hidden"
      style="
        backgroundImage: url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop');
        backgroundSize: cover;
        backgroundPosition: center;
        backgroundAttachment: fixed;
        minHeight: 400px;
        display: flex;
        alignItems: center;
      "
    >
      <!-- Overlay - Siyah-Beyaz -->
      <div 
        style="
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          backgroundColor: rgba(0, 0, 0, 0.5);
          backdropFilter: grayscale(100%);
          zIndex: 1;
        "
      ></div>
      
      <div class="container" style="position: relative; zIndex: 2;">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <h1 class="display-3 fw-bold mb-4 text-white" style="letterSpacing: 1px; textShadow: '2px 2px 4px rgba(0,0,0,0.5)';">Blog & Rehberler</h1>
            <p class="lead fs-5 text-white" style="lineHeight: 1.8; textShadow: '1px 1px 2px rgba(0,0,0,0.5)';">
              Gümrük mevzuatı, dış ticaret ve lojistik hakkında uzman görüşler, güncel haberler ve kapsamlı rehberler
            </p>
            <div class="mt-4">
              <span class="badge bg-white text-dark fs-6 px-3 py-2 me-2">
                <i class="bi bi-lightning-fill me-2"></i>Güncel İçerik
              </span>
              <span class="badge bg-white text-dark fs-6 px-3 py-2">
                <i class="bi bi-book-half me-2"></i>Uzman Rehberleri
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Listesi -->
    <section class="blog-list">
      <div class="container">
        <!-- Kategoriler -->
        <div class="categories mb-5">
          <div class="d-flex flex-wrap gap-2 justify-content-center">
            <button 
              v-for="cat in categoryOptions" 
              :key="cat.key"
              :class="['btn', selectedCategory === cat.key ? 'btn-primary' : 'btn-outline-primary']"
              @click="selectedCategory = cat.key"
            >
              {{ cat.label }}
            </button>
          </div>
        </div>

        <!-- Blog Kartları -->
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="post in filteredPosts" :key="post.id">
            <article class="card h-100">
              <img :src="post.image" class="card-img-top" :alt="post.title">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <span 
                    class="badge"
                    :style="{ backgroundColor: getCategoryColor(post.category) }"
                  >
                    {{ post.category }}
                  </span>
                  <small class="text-muted">
                    <i class="bi bi-calendar3 me-1"></i>
                    {{ post.date }}
                  </small>
                </div>
                <h5 class="card-title">
                  <NuxtLink :to="`/blog/${post.slug}`" class="text-navy text-decoration-none">
                    {{ post.title }}
                  </NuxtLink>
                </h5>
                <p class="card-text text-secondary">{{ post.excerpt }}</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                  <Button text="Devamını Oku" variant="secondary" icon="arrow" :to="`/blog/${post.slug}`" />
                  <small class="text-muted">
                    <i class="bi bi-clock me-1"></i>
                    {{ post.readTime }} dk
                  </small>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Pagination -->
        <nav aria-label="Blog pagination" class="mt-5" v-if="totalPages > 1">
          <ul class="pagination justify-content-center">
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <a class="page-link" href="#" @click.prevent="currentPage--">Önceki</a>
            </li>
            <li 
              class="page-item" 
              v-for="page in totalPages" 
              :key="page"
              :class="{ active: currentPage === page }"
            >
              <a class="page-link" href="#" @click.prevent="currentPage = page">{{ page }}</a>
            </li>
            <li class="page-item" :class="{ disabled: currentPage === totalPages }">
              <a class="page-link" href="#" @click.prevent="currentPage++">Sonraki</a>
            </li>
          </ul>
        </nav>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter-section bg-light-gray">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-6 text-center">
            <h3 class="fw-bold text-navy mb-3">E-Bülten Aboneliği</h3>
            <p class="text-secondary mb-4">
              Gümrük ve dış ticaret alanındaki güncel gelişmelerden haberdar olun
            </p>
            <form class="newsletter-form">
              <div class="input-group">
                <input 
                  type="email" 
                  class="form-control" 
                  placeholder="E-posta adresiniz"
                  required
                >
                <button class="btn btn-primary" type="submit">Abone Ol</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const categoryOptions = ref([
  { key: 'Tümü', label: 'Tümü', icon: 'bookmark', color: '#1f3a70' },
  { key: 'Mevzuat', label: 'Mevzuat', icon: 'file-earmark-text', color: '#d32f2f' },
  { key: 'Güncel', label: 'Güncel', icon: 'lightning-fill', color: '#f57c00' },
  { key: 'Rehber', label: 'Rehber', icon: 'book-half', color: '#388e3c' },
  { key: 'Haber', label: 'Haber', icon: 'newspaper', color: '#1976d2' }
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
  } catch (error) {
    console.log('Backend\'den yüklenemedi')
    blogPosts.value = []
  } finally {
    loading.value = false
  }
})

const filteredPosts = computed(() => {
  if (selectedCategory.value === 'Tümü') {
    return blogPosts.value
  }
  return blogPosts.value.filter(post => post.category === selectedCategory.value)
})

const totalPages = computed(() => {
  return Math.ceil(filteredPosts.value.length / postsPerPage)
})

const getCategoryColor = (categoryName: string) => {
  const cat = categoryOptions.value.find(c => c.label === categoryName)
  return cat ? cat.color : '#1f3a70'
}
</script>

