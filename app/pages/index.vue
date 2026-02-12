<template>
  <div>
    <!-- Hero Section - Healance Style -->
    <section class="hero-healance">
      <div class="hero-background" style="background-image: url('/g1.jpg');"></div>
      <div class="hero-overlay-healance"></div>
      
      <div class="container-fluid h-100">
        <div class="row h-100 align-items-center">
          <div class="col-lg-6 hero-content-healance">
            <h1 class="hero-title-healance">
              <span class="title-light">Güvenilir Lojistik</span>
              <span class="title-bold">Danışmanlığı Hizmeti</span>
            </h1>
            
            <div class="hero-subtitle">
              <p class="text-white-50">
                GEFCO LOJİSTİK olarak uluslararası ticaretinizde uzman ekibimizle yanınızdayız. 
                İthalat, ihracat ve transit işlemlerinizi hızlı ve güvenli 
                şekilde gerçekleştiriyoruz.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Feature Cards -->
      <div class="feature-cards-bottom">
        <div class="container">
          <div class="row g-0">
            <div class="col-md-4">
              <div class="feature-card-healance">
                <i class="bi bi-globe feature-icon"></i>
                <div>
                  <h6 class="mb-1">Uluslararası Deneyim</h6>
                  <small>Küresel ticaret ağınız için rehberlik</small>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="feature-card-healance">
                <i class="bi bi-shield-check feature-icon"></i>
                <div>
                  <h6 class="mb-1">Lisanslı Uzmanlar</h6>
                  <small>Yetkilendirilmiş gümrük müşavirleri</small>
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <div class="feature-card-healance">
                <i class="bi bi-headset feature-icon"></i>
                <div>
                  <h6 class="mb-1">7/24 Destek</h6>
                  <small>Büyüyen küresel topluluk desteği</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hizmetlerimiz Section - Balance Style -->
    <section class="services-balance">
      <div class="container py-5">
        <div class="row align-items-center">
          <!-- Left Side - Image & Title -->
          <div class="col-lg-5">
            <div class="services-left">
              <p class="services-label">◆ GEFCO LOJİSTİK </p>
              <h2 class="services-main-title">
                Hizmetlerimiz
              </h2>
              <p class="services-main-description">
                GEFCO LOJİSTİK olarak uluslararası ticaretinizde ihtiyacınız olan profesyonel 
                lojistik ve danışmanlık hizmetleri sunuyoruz.
              </p>
              <div class="services-image mt-4">
                <img src="/g2.jpg" alt="GEFCO LOJİSTİK Hizmetleri" class="img-fluid rounded-3">
              </div>
            </div>
          </div>

          <!-- Right Side - Service Cards -->
          <div class="col-lg-7">
            <div class="row g-3">
              <div class="col-md-6" v-for="service in services" :key="service.id">
                <div class="service-card-balance">
                  <div class="service-icon-wrapper">
                    <i :class="`bi ${service.icon}`"></i>
                  </div>
                  <h5 class="service-title-balance">{{ service.title }}</h5>
                  <p class="service-text-balance">
                    {{ service.description }}
                  </p>
                  <NuxtLink 
                    :to="service.link || '/hizmetler'" 
                    :external="!!service.link"
                    class="btn btn-sm btn-outline-primary"
                  >
                    <i class="bi bi-arrow-right me-2"></i>Detayları Gör
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Deneyim ve Uzmanlık Section -->
    <section class="expertise-section">
      <div class="container py-5">
        <div class="row align-items-center">
          <!-- Left Side - Content -->
          <div class="col-lg-6">
            <div class="expertise-content">
              <p class="expertise-label">◆ Neden Bizi Seçmelisiniz</p>
              <h2 class="expertise-title">
                <span class="title-light">Her Adımda</span>
                <span class="title-dark">Güvenilir Destek</span>
              </h2>
              <p class="expertise-description">
                GEFCO LOJİSTİK olarak güvenli prosedürler, akredite uzmanlar ve kanıta dayalı yaklaşımlarla, 
                işletmenizi zorluklarla başa çıkma, büyüme ve sürdürülebilir başarıya 
                ulaşma konusunda güçlendirmek için buradayız.
              </p>
              
            </div>

            <!-- Bottom Feature Cards -->
            <div class="row g-3 mt-4">
              <div class="col-md-6">
                <div class="expertise-feature">
                  <i class="bi bi-person-gear"></i>
                  <div>
                    <h6>Kişiselleştirilmiş Hizmet</h6>
                    <small>Benzersiz hedeflerinize özel çözümler</small>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="expertise-feature">
                  <i class="bi bi-award"></i>
                  <div>
                    <h6>Uzman Kadro</h6>
                    <small>Lisanslı gümrük müşavirleri</small>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="expertise-feature">
                  <i class="bi bi-calendar-check"></i>
                  <div>
                    <h6>Esnek Erişim</h6>
                    <small>Online ve yüz yüze danışmanlık</small>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="expertise-feature">
                  <i class="bi bi-patch-check"></i>
                  <div>
                    <h6>Kanıtlanmış Başarı</h6>
                    <small>%89 başarı oranı ile 7/24 destek</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Side - Image -->
          <div class="col-lg-6">
            <div class="expertise-image">
              <img src="/g1.jpg" alt="GEFCO LOJİSTİK Danışmanlığı" class="img-fluid rounded-3">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Preview -->
    <section class="blog-preview bg-light-gray">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Son Yazılar</h2>
          <p class="text-secondary">Gümrük mevzuatı ve dış ticaret hakkında güncel içerikler</p>
        </div>
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="post in blogPosts" :key="post.id">
            <div class="card h-100">
              <img :src="post.image" class="card-img-top" :alt="post.title">
              <div class="card-body">
                <span class="badge bg-primary mb-2">{{ post.category }}</span>
                <h5 class="card-title">{{ post.title }}</h5>
                <p class="card-text text-secondary">{{ post.excerpt }}</p>
                <Button text="Devamını Oku" variant="secondary" icon="arrow" :to="`/blog/${post.slug}`" />
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-5">
          <NuxtLink to="/blog" class="btn btn-outline-primary">
            Tüm Yazılar
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Service {
  id: string
  title: string
  slug: string
  description: string
  icon: string
  featured?: boolean
  link?: string
}

const blogPosts = ref<any[]>([])
const services = ref<Service[]>([])

onMounted(async () => {
  try {
    // Blog posts
    const blogResponse = await $fetch('http://localhost:4000/api/blog')
    blogPosts.value = (blogResponse as any[]).slice(0, 3)
    
    // Services - featured olanları göster
    const servicesResponse = await $fetch('http://localhost:4000/api/services')
    const allServices = servicesResponse as Service[]
    services.value = allServices.filter(s => s.featured).slice(0, 4)
  } catch (error) {
    console.log('Veriler yüklenemedi', error)
  }
})
</script>
