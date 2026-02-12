<template>
  <header class="header-modern">
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top">
      <div class="container">
        <NuxtLink to="/" class="navbar-brand">
          <span class="brand-text fw-normal">{{ headerText }}</span>
        </NuxtLink>
        
        <button 
          class="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-center">
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Hizmetler
              </a>
              <div class="dropdown-menu dropdown-menu-services">
                <div class="dropdown-content-wrapper">
                  <!-- Sol taraf - Başlık ve Açıklama -->
                  <div class="dropdown-left">
                    <div class="dropdown-left-title">shadcn/ui</div>
                    <div class="dropdown-left-description">Gümrük hizmetleri kapsamlı çözüm</div>
                  </div>
                  
                  <!-- Sağ taraf - Hizmetler listesi -->
                  <div class="dropdown-right">
                    <div class="dropdown-service-item" v-for="service in services" :key="service.id">
                      <div class="service-title">{{ service.title }}</div>
                      <div class="service-description">{{ service.description }}</div>
                    </div>
                    <div class="dropdown-divider"></div>
                    <NuxtLink to="/hizmetler" class="dropdown-all-services">
                      Tüm Hizmetler →
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </li>
            <li class="nav-item">
              <NuxtLink to="/hakkimizda" class="nav-link">Hakkımızda</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/blog" class="nav-link">Blog</NuxtLink>
            </li>
            <li class="nav-item">
              <NuxtLink to="/iletisim" class="nav-link">İletişim</NuxtLink>
            </li>
            <li class="nav-item ms-lg-3">
              <NuxtLink to="/iletisim" class="btn-header-cta">
                Teklif Al
              </NuxtLink>
            </li>
            <li class="nav-item ms-lg-2">
              <NuxtLink to="/iletisim" class="btn-header-support">
                İhale Girişi
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Service {
  id: string
  title: string
  description: string
  icon: string
}

interface Settings {
  headerText: string
}

const headerText = ref('GEFCO LOJİSTİK')
const services = ref<Service[]>([])

onMounted(async () => {
  // Settings'ten header text al
  try {
    const settingsRes = await $fetch('http://localhost:4000/api/settings')
    if ((settingsRes as any)?.headerText) {
      headerText.value = (settingsRes as any).headerText
    }
  } catch (error) {
    console.log('Settings yüklenemedi')
  }

  // Services'ten tüm hizmetleri al
  try {
    const servicesRes = await $fetch('http://localhost:4000/api/services')
    services.value = (servicesRes as Service[])
  } catch (error) {
    console.log('Services yüklenemedi')
  }

  // Scroll effect
  const updateHeader = () => {
    const header = document.querySelector('.navbar')
    const heroSection = document.querySelector('.hero-healance')
    
    if (!header) return
    
    // Hero section yüksekliğini al
    const heroHeight = heroSection ? heroSection.clientHeight : 800
    
    // Eğer hero section içindeyse transparan, dışındaysa beyaz
    if (window.scrollY > heroHeight - 100) {
      header.classList.add('scrolled')
      header.classList.add('on-white')
    } else if (window.scrollY > 50) {
      header.classList.add('scrolled')
      header.classList.remove('on-white')
    } else {
      header.classList.remove('scrolled')
      header.classList.remove('on-white')
    }
  }
  
  window.addEventListener('scroll', updateHeader)
  updateHeader() // İlk yüklemede kontrol et
})
</script>

<style scoped>
.navbar {
  transition: all 0.3s ease;
  background: transparent !important;
  padding: 1.25rem 0;
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.15) !important;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 0.75rem 0;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

/* Beyaz bölgelerde koyu arka plan */
.navbar.on-white {
  background: rgba(255, 255, 255, 0.95) !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.navbar.on-white .brand-text {
  color: #1a1a1a !important;
}

.navbar.on-white .nav-link {
  color: rgba(26, 26, 26, 0.85) !important;
}

.navbar.on-white .nav-link:hover {
  color: #1a1a1a !important;
}

.navbar.on-white .btn-header-cta {
  background: rgba(26, 26, 26, 0.1);
  color: #1a1a1a;
  border: 1px solid rgba(26, 26, 26, 0.2);
}

.navbar.on-white .btn-header-cta:hover {
  background: rgba(26, 26, 26, 0.15);
}

.navbar.on-white .btn-header-support {
  background: #1a1a1a;
  color: white;
}

.navbar.on-white .btn-header-support:hover {
  background: #0a0a0a;
}

.brand-text {
  font-size: 1.25rem;
  color: white;
  letter-spacing: -0.3px;
  font-weight: 400;
}

.nav-link {
  color: rgba(255, 255, 255, 0.85) !important;
  font-weight: 400;
  padding: 0.5rem 1rem !important;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.nav-link:hover {
  color: white !important;
}

.btn-header-cta {
  background: rgba(255, 255, 255, 0.15);
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-header-cta:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.3);
}

.btn-header-support {
  background: var(--white);
  color: var(--primary-dark);
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-header-support:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-2px);
}

/* Dropdown Menu Styles */
.dropdown-menu-services {
  background: white !important;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.1);
  padding: 0;
  min-width: 560px;
  margin-top: 0.75rem;
  animation: slideDown 0.3s ease-out;
  position: absolute !important;
  right: -100px !important;
  left: auto !important;
  top: 100% !important;
  overflow: hidden;
}

.dropdown-content-wrapper {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 0;
}

/* Sol taraf - Gri arka planlı başlık */
.dropdown-left {
  background: #f8f8f8;
  padding: 0.9rem 0.85rem;
  border-right: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.dropdown-left-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.dropdown-left-description {
  font-size: 0.7rem;
  color: #888;
  line-height: 1.3;
}

/* Sağ taraf - Hizmetler listesi */
.dropdown-right {
  padding: 0.5rem 0;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-service-item {
  padding: 0.5rem 1.15rem;
  transition: all 0.2s ease;
  cursor: pointer;
  border-left: 3px solid transparent;
  background: white;
}

.dropdown-service-item:hover {
  background-color: #fafafa;
  border-left-color: #1f3a70;
  padding-left: 1.35rem;
}

.service-title {
  color: #1f3a70;
  font-weight: 600;
  font-size: 0.82rem;
  margin-bottom: 0.15rem;
}

.service-description {
  color: #888;
  font-size: 0.7rem;
  line-height: 1.3;
}

.dropdown-divider {
  margin: 0.4rem 0;
  border: none;
  border-top: 1px solid #e5e5e5;
}

.dropdown-all-services {
  display: block;
  padding: 0.5rem 1.15rem;
  color: #1f3a70 !important;
  font-weight: 600;
  font-size: 0.82rem;
  text-decoration: none;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  background: white;
}

.dropdown-all-services:hover {
  background-color: #fafafa;
  border-left-color: #1f3a70;
  padding-left: 1.35rem;
}

.nav-link.dropdown-toggle {
  position: relative;
}

.nav-link.dropdown-toggle::after {
  transition: transform 0.3s ease;
}
</style>

