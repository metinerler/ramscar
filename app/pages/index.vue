<template>
  <div style="display:flex;flex-direction:column">
    <!-- Hero Section - Healance Style -->
    <section class="hero-healance" :style="{ order: getSectionOrder('hero') }">
      <div class="hero-background" :style="{ backgroundImage: `url('${get('heroImage', '/hero1.png')}')` }"></div>
      <div class="hero-overlay-healance"></div>
      
      <div class="container-fluid h-100">
        <div class="row h-100 align-items-center">
          <div class="col-lg-6 hero-content-healance">
            <h1 class="hero-title-healance">
              <span class="title-light">{{ get('heroTitleLight', 'Otomotiv Filtre Üretiminde') }}</span>
              <span class="title-bold">{{ get('heroTitleBold', 'Güvenilir Tedarikçi') }}</span>
            </h1>
            
            <div class="hero-subtitle">
              <p class="text-white-50">{{ get('heroSubtitle', 'RAMS PART Filtre Otomotiv Sanayi ve Ticaret Limited Şirketi, otomotiv yedek parça sektörüne yönelik hava, yağ, yakıt ve kabin filtrelerinin üretimini ve toptan tedariğini gerçekleştiren bir üretici firmadır.') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Feature Cards -->
      <div class="feature-cards-bottom">
        <div class="container">
          <div class="row g-0">
            <template v-if="heroFeatures.length">
              <div class="col-md-4" v-for="f in heroFeatures" :key="f.title">
                <div class="feature-card-healance">
                  <i :class="`bi ${f.icon} feature-icon`"></i>
                  <div>
                    <h6 class="mb-1">{{ f.title }}</h6>
                    <small>{{ f.subtitle }}</small>
                  </div>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="col-md-4">
                <div class="feature-card-healance">
                  <i class="bi bi-globe feature-icon"></i>
                  <div>
                    <h6 class="mb-1">Yüksek Filtrasyon Performansı</h6>
                    <small>Güçlü, verimli, dayanıklı filtrasyon</small>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="feature-card-healance">
                  <i class="bi bi-shield-check feature-icon"></i>
                  <div>
                    <h6 class="mb-1">OEM Kalite Standartları</h6>
                    <small>Orijinal uyumlu yüksek kalite</small>
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="feature-card-healance">
                  <i class="bi bi-headset feature-icon"></i>
                  <div>
                    <h6 class="mb-1">Hızlı Tedarik ve Güvenilir Lojistik</h6>
                    <small>Zamanında teslimat, güvenli sevkiyat</small>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- Hizmetlerimiz Section - Balance Style -->
    <section class="services-balance" :style="{ order: getSectionOrder('services') }">
      <div class="container py-5">
        <div class="row align-items-center">
          <!-- Left Side - Image & Title -->
          <div class="col-lg-5">
            <div class="services-left">
              <p class="services-label">{{ get('servicesLabel', '◆ ramscar') }}</p>
              <h2 class="services-main-title">{{ get('servicesTitle', 'Üretim ve Çözüm Alanlarımız') }}</h2>
              <p class="services-main-description">{{ get('servicesDescription', 'RAMS Car Filtre Otomotiv olarak otomotiv sektörüne yönelik filtre üretimi, özel üretim çözümleri ve kurumsal tedarik hizmetleri sunuyoruz.') }}</p>
              <div class="services-image mt-4">
                <img :src="get('servicesImage', '/as1.png')" alt="ramscar Hizmetleri" class="img-fluid rounded-3">
              </div>
            </div>
          </div>

          <!-- Right Side - Service Cards -->
          <div class="col-lg-7">
            <div class="row g-3">
              <div class="col-md-6" v-for="service in services" :key="service.id">
                <div
                  class="service-card-balance"
                  :style="{ '--accent-start': service.accentColor || '#c1121f', '--accent-end': service.accentColor || '#e63946' }"
                >
                  <div class="service-icon-wrapper">
                    <i :class="`bi ${service.icon}`"></i>
                  </div>
                  <h5 class="service-title-balance">{{ service.title }}</h5>
                  <p class="service-text-balance">
                    {{ service.description }}
                  </p>
                  <Button
                    :to="service.link || '/hizmetler'"
                    variant="primary"
                    size="sm"
                    left-icon="bi bi-arrow-right"
                    label="Detayları Gör"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Deneyim ve Uzmanlık Section -->
    <section class="expertise-section" :style="{ order: getSectionOrder('expertise') }">
      <div class="container py-5">
        <div class="row align-items-center">
          <!-- Left Side - Content -->
          <div class="col-lg-6">
            <div class="expertise-content">
              <p class="expertise-label">{{ get('expertiseLabel', '◆ Neden Bizi Seçmelisiniz') }}</p>
              <h2 class="expertise-title">
                <span class="title-light">{{ get('expertiseTitleLight', 'Her Adımda') }}</span>
                <span class="title-dark">{{ get('expertiseTitleDark', 'Güvenilir Destek') }}</span>
              </h2>
              <p class="expertise-description">{{ get('expertiseDescription', 'ramscar olarak güvenli prosedürler, akredite uzmanlar ve kanıta dayalı yaklaşımlarla, işletmenizi zorluklarla başa çıkma, büyüme ve sürdürülebilir başarıya ulaşma konusunda güçlendirmek için buradayız.') }}</p>
            </div>

            <!-- Bottom Feature Cards -->
            <div class="row g-3 mt-4">
              <template v-if="expertiseFeatures.length">
                <div class="col-md-6" v-for="f in expertiseFeatures" :key="f.title">
                  <div class="expertise-feature">
                    <i :class="`bi ${f.icon}`"></i>
                    <div>
                      <h6>{{ f.title }}</h6>
                      <small>{{ f.subtitle }}</small>
                    </div>
                  </div>
                </div>
              </template>
              <template v-else>
                <div class="col-md-6">
                  <div class="expertise-feature">
                    <i class="bi bi-person-gear"></i>
                    <div><h6>Kişiselleştirilmiş Hizmet</h6><small>Benzersiz hedeflerinize özel çözümler</small></div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="expertise-feature">
                    <i class="bi bi-award"></i>
                    <div><h6>Uzman Kadro</h6><small>Lisanslı gümrük müşavirleri</small></div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="expertise-feature">
                    <i class="bi bi-calendar-check"></i>
                    <div><h6>Esnek Erişim</h6><small>Online ve yüz yüze danışmanlık</small></div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="expertise-feature">
                    <i class="bi bi-patch-check"></i>
                    <div><h6>Kanıtlanmış Başarı</h6><small>%89 başarı oranı ile 7/24 destek</small></div>
                  </div>
                </div>
              </template>
            </div>
          </div>

          <!-- Right Side - Image -->
          <div class="col-lg-6">
            <div class="expertise-image">
              <img :src="get('expertiseImage', '/an3.png')" alt="ramscar Danışmanlığı" class="img-fluid rounded-3">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Preview -->
    <section class="blog-preview bg-light-gray" :style="{ order: getSectionOrder('blog') }">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">{{ get('blogSectionTitle', 'Son Yazılar') }}</h2>
          <p class="text-secondary">{{ get('blogSectionSubtitle', 'Filtre ve otomotiv hakkında güncel içerikler') }}</p>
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
          <Button to="/blog" variant="primary" label="Tüm Yazılar" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const config = useRuntimeConfig()
const API = config.public.apiBase

const { get, settings } = useSiteSettings()

const heroFeatures = computed<{ icon: string; title: string; subtitle: string }[]>(
  () => settings.value?.heroFeatures ?? []
)
const expertiseFeatures = computed<{ icon: string; title: string; subtitle: string }[]>(
  () => settings.value?.expertiseFeatures ?? []
)

const defaultSectionOrder = ['hero', 'services', 'expertise', 'blog']
const sectionOrder = computed<string[]>(() => {
  const order = settings.value?.sectionOrder
  return Array.isArray(order) && order.length ? order : defaultSectionOrder
})
const getSectionOrder = (id: string) => {
  const idx = sectionOrder.value.indexOf(id)
  return idx === -1 ? 99 : idx
}

interface Service {
  id: string
  title: string
  slug: string
  description: string
  icon: string
  featured?: boolean
  link?: string
}

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  image?: string
}

const blogPosts = ref<BlogPost[]>([])
const services = ref<Service[]>([])

const fallbackServices: Service[] = [
  { id: 's1', title: 'Hava Filtresi Üretimi',   slug: 'hava-filtresi',  description: 'Motor koruma için yüksek performanslı hava filtresi.',   icon: 'bi-wind',              featured: true, link: '/urunler?category=Hava Filtresi' },
  { id: 's2', title: 'Yağ Filtresi Üretimi',    slug: 'yag-filtresi',   description: 'Motor yağını temiz tutan güçlü filtre çözümleri.',       icon: 'bi-droplet-fill',      featured: true, link: '/urunler?category=Yağ Filtresi' },
  { id: 's3', title: 'Yakıt Filtresi Üretimi',  slug: 'yakit-filtresi', description: 'Yakıt sistemini koruyan hassas filtrasyon.',             icon: 'bi-fuel-pump-fill',    featured: true, link: '/urunler?category=Yakıt Filtresi' },
  { id: 's4', title: 'OEM / Özel Üretim',       slug: 'oem-uretim',     description: 'Müşteri markası ile özel etiketli ve OEM üretim.',       icon: 'bi-patch-check-fill',  featured: true, link: '/iletisim' },
]

const fallbackBlog: BlogPost[] = [
  { id: 'b1', title: 'Filtre Seçiminde Dikkat Edilmesi Gerekenler', slug: 'filtre-secimi',     excerpt: 'Doğru filtre seçimi motor ömrünü uzatır.',     category: 'Teknik',  image: '/hero1.png' },
  { id: 'b2', title: 'OEM ve Aftermarket Filtre Farkı',             slug: 'oem-aftermarket',   excerpt: 'OEM ve aftermarket ürünlerin karşılaştırması.', category: 'Bilgi',   image: '/hero1.png' },
  { id: 'b3', title: 'Toptan Yedek Parça Tedarikinde Süreç',        slug: 'toptan-tedarik',    excerpt: 'Toptan tedarik sürecinin adımları.',            category: 'Tedarik', image: '/hero1.png' },
]

onMounted(async () => {
  // Hizmetler
  try {
    const res = await $fetch<Service[]>(`${API}/services`)
    const all = Array.isArray(res) ? res : []
    services.value = all.filter(s => s.featured).slice(0, 4)
    if (!services.value.length) services.value = fallbackServices
  } catch {
    services.value = fallbackServices
  }

  // Blog
  try {
    const res = await $fetch<BlogPost[]>(`${API}/blog`)
    blogPosts.value = Array.isArray(res) ? res.slice(0, 3) : fallbackBlog
    if (!blogPosts.value.length) blogPosts.value = fallbackBlog
  } catch {
    blogPosts.value = fallbackBlog
  }
})
</script>

<style scoped>
.expertise-section {
  background-color: #ffffff;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px),
    repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px);
  background-size: 50px 50px;
}

.services-balance {
  background-color: #ffffff;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px),
    repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px);
  background-size: 50px 50px;
}
</style>
