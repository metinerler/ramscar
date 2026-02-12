<template>
  <div>
    <!-- Hero Section -->
    <section 
      class="page-hero position-relative overflow-hidden"
      style="
        backgroundImage: url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=400&fit=crop');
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
            <h1 class="display-3 fw-bold mb-4 text-white" style="letterSpacing: 1px; textShadow: '2px 2px 4px rgba(0,0,0,0.5)';">İletişim</h1>
            <p class="lead fs-5 text-white" style="lineHeight: 1.8; textShadow: '1px 1px 2px rgba(0,0,0,0.5)';">
              Gümrük işlemleriniz için bizimle doğrudan iletişime geçin. Hızlı yanıt, profesyonel hizmet
            </p>
            <div class="mt-4">
              <span class="badge bg-white text-dark fs-6 px-3 py-2 me-2">
                <i class="bi bi-telephone-fill me-2"></i>Hızlı İletişim
              </span>
              <span class="badge bg-white text-dark fs-6 px-3 py-2">
                <i class="bi bi-envelope-fill me-2"></i>7/24 Destek
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- İletişim Section -->
    <section class="contact-section">
      <div class="container">
        <div class="row g-5">
          <!-- İletişim Formu -->
          <div class="col-lg-7">
            <div class="contact-form-wrapper">
              <h2 class="fw-bold text-navy mb-4">Teklif Talebi Formu</h2>
              <p class="text-secondary mb-4">
                Detaylı bilgi ve fiyat teklifi almak için formu doldurun, 
                en kısa sürede size dönüş yapalım.
              </p>

              <form @submit.prevent="handleSubmit" class="contact-form">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label">Ad Soyad *</label>
                    <input 
                      type="text" 
                      class="form-control" 
                      v-model="formData.name"
                      required
                    >
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Firma Adı *</label>
                    <input 
                      type="text" 
                      class="form-control" 
                      v-model="formData.company"
                      required
                    >
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">E-posta *</label>
                    <input 
                      type="email" 
                      class="form-control" 
                      v-model="formData.email"
                      required
                    >
                  </div>
                  <div class="col-md-6">
                    <label class="form-label">Telefon *</label>
                    <input 
                      type="tel" 
                      class="form-control" 
                      v-model="formData.phone"
                      required
                    >
                  </div>
                  <div class="col-12">
                    <label class="form-label">Hizmet Türü *</label>
                    <div class="custom-select">
                      <div class="select-trigger" @click="toggleServiceDropdown">
                        <span class="select-label">{{ selectedServiceLabel || 'Seçiniz...' }}</span>
                        <svg class="chevron-icon" :class="{ open: isServiceDropdownOpen }" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M19 9l-7 7-7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                      </div>

                      <div v-if="isServiceDropdownOpen" class="select-dropdown">
                        <div class="select-search">
                          <i class="bi bi-search"></i>
                          <input 
                            type="text" 
                            class="search-input"
                            placeholder="Hizmet Ara..."
                            v-model="serviceSearch"
                            @click.stop
                          >
                        </div>
                        
                        <div class="select-options">
                          <div 
                            v-for="service in filteredServices"
                            :key="service.id"
                            class="select-option"
                            :class="{ selected: formData.service === service.slug }"
                            @click="selectService(service)"
                          >
                            <span class="option-label">{{ service.title }}</span>
                            <i v-if="formData.service === service.slug" class="bi bi-check-lg"></i>
                          </div>
                          
                          <div v-if="filteredServices.length === 0" class="select-empty">
                            Sonuç bulunamadı
                          </div>
                        </div>
                      </div>

                      <input type="hidden" v-model="formData.service" required>
                    </div>
                  </div>
                  <div class="col-12">
                    <label class="form-label">Mesajınız *</label>
                    <textarea 
                      class="form-control" 
                      rows="5"
                      v-model="formData.message"
                      required
                    ></textarea>
                  </div>
                  <div class="col-12">
                    <div class="form-check">
                      <input 
                        class="form-check-input" 
                        type="checkbox" 
                        id="kvkk"
                        v-model="formData.kvkk"
                        required
                      >
                      <label class="form-check-label" for="kvkk">
                        <a href="/kvkk" target="_blank">KVKK</a> kapsamında 
                        kişisel verilerimin işlenmesini kabul ediyorum. *
                      </label>
                    </div>
                  </div>
                  <div class="col-12">
                    <button type="submit" class="btn btn-primary btn-lg w-100">
                      <i class="bi bi-send me-2"></i>
                      Gönder
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <!-- İletişim Bilgileri ve Harita -->
          <div class="col-lg-5">
            <div class="contact-info">
              <h3 class="fw-bold text-navy mb-4">İletişim Bilgileri</h3>
              
              <div class="info-item mb-4">
                <div class="info-icon">
                  <i class="bi bi-geo-alt-fill"></i>
                </div>
                <div class="info-content">
                  <h6 class="fw-bold mb-1">Adres</h6>
                  <p class="text-secondary mb-0">
                    {{ contactInfo.address }}
                  </p>
                </div>
              </div>

              <div class="info-item mb-4">
                <div class="info-icon">
                  <i class="bi bi-telephone-fill"></i>
                </div>
                <div class="info-content">
                  <h6 class="fw-bold mb-1">Telefon</h6>
                  <p class="text-secondary mb-0">
                    <a :href="`tel:${contactInfo.phone1}`">{{ contactInfo.phone1 }}</a><br>
                    <a v-if="contactInfo.phone2" :href="`tel:${contactInfo.phone2}`">{{ contactInfo.phone2 }}</a>
                  </p>
                </div>
              </div>

              <div class="info-item mb-4">
                <div class="info-icon">
                  <i class="bi bi-envelope-fill"></i>
                </div>
                <div class="info-content">
                  <h6 class="fw-bold mb-1">E-posta</h6>
                  <p class="text-secondary mb-0">
                    <a :href="`mailto:${contactInfo.email1}`">{{ contactInfo.email1 }}</a><br>
                    <a v-if="contactInfo.email2" :href="`mailto:${contactInfo.email2}`">{{ contactInfo.email2 }}</a>
                  </p>
                </div>
              </div>

              <div class="info-item mb-4">
                <div class="info-icon">
                  <i class="bi bi-clock-fill"></i>
                </div>
                <div class="info-content">
                  <h6 class="fw-bold mb-1">Çalışma Saatleri</h6>
                  <p class="text-secondary mb-0">
                    Pazartesi - Cuma: {{ contactInfo.workingHoursWeekday }}<br>
                    Acil Durumlar: {{ contactInfo.workingHoursEmergency }}
                  </p>
                </div>
              </div>

              <!-- Harita -->
              <div class="map-container mt-4">
                <iframe 
                  v-if="contactInfo.mapEmbedUrl"
                  :src="contactInfo.mapEmbedUrl"
                  width="100%" 
                  height="300" 
                  style="border:0; border-radius: 0.75rem;" 
                  allowfullscreen
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SSS Section -->
    <section class="faq-section bg-light-gray">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Sık Sorulan Sorular</h2>
          <p class="text-secondary">En çok merak edilen sorular ve cevapları</p>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="accordion" id="faqAccordion">
              <div class="accordion-item" v-for="(faq, index) in faqs" :key="faq.id">
                <h2 class="accordion-header">
                  <button 
                    class="accordion-button" 
                    :class="{ collapsed: index !== 0 }"
                    type="button" 
                    data-bs-toggle="collapse" 
                    :data-bs-target="`#faq${index}`"
                  >
                    {{ faq.question }}
                  </button>
                </h2>
                <div 
                  :id="`faq${index}`" 
                  class="accordion-collapse collapse"
                  :class="{ show: index === 0 }"
                  data-bs-parent="#faqAccordion"
                >
                  <div class="accordion-body">
                    {{ faq.answer }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Başarı Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="showSuccessModal = false">
      <div class="modal-content modal-success" @click.stop>
        <div class="modal-icon">
          <i class="bi bi-check-circle"></i>
        </div>
        <h3 class="modal-title">Teklifiniz Gönderildi!</h3>
        <p class="modal-message">
          Mesajınız başarıyla alındı. En kısa sürede size dönüş yapmak için çalışacağız.
        </p>
        <button class="modal-btn" @click="showSuccessModal = false">Kapat</button>
      </div>
    </div>

    <!-- Hata Modal -->
    <div v-if="showErrorModal" class="modal-overlay" @click="showErrorModal = false">
      <div class="modal-content modal-error" @click.stop>
        <div class="modal-icon">
          <i class="bi bi-exclamation-circle"></i>
        </div>
        <h3 class="modal-title">Hata!</h3>
        <p class="modal-message">
          Mesaj gönderimi başarısız oldu. Lütfen daha sonra tekrar deneyin.
        </p>
        <button class="modal-btn" @click="showErrorModal = false">Kapat</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'

interface ContactInfo {
  address: string;
  phone1: string;
  phone2: string;
  email1: string;
  email2: string;
  workingHoursWeekday: string;
  workingHoursEmergency: string;
  mapEmbedUrl: string;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

interface Service {
  id: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  image?: string;
}

const formData = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  kvkk: false
})

const contactInfo = ref<ContactInfo>({
  address: '',
  phone1: '',
  phone2: '',
  email1: '',
  email2: '',
  workingHoursWeekday: '09:00 - 18:00',
  workingHoursEmergency: '7/24 Hizmet',
  mapEmbedUrl: ''
})

const faqs = ref<FAQ[]>([])
const services = ref<Service[]>([])
const showSuccessModal = ref(false)
const showErrorModal = ref(false)
const isServiceDropdownOpen = ref(false)
const serviceSearch = ref('')

// Filtered services computed
const filteredServices = computed(() => {
  return services.value.filter(service =>
    service.title.toLowerCase().includes(serviceSearch.value.toLowerCase())
  )
})

// Selected service label computed
const selectedServiceLabel = computed(() => {
  return services.value.find(s => s.slug === formData.service)?.title || ''
})

const selectService = (service: Service) => {
  formData.service = service.slug
  isServiceDropdownOpen.value = false
  serviceSearch.value = ''
}

const toggleServiceDropdown = () => {
  isServiceDropdownOpen.value = !isServiceDropdownOpen.value
}

const closeSuccessModal = () => {
  showSuccessModal.value = false
}

const handleSubmit = async () => {
  try {
    const response = await $fetch('http://localhost:4000/api/contacts', {
      method: 'POST',
      body: {
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: formData.phone,
        serviceType: formData.service,
        message: formData.message,
      }
    })
    
    showSuccessModal.value = true
    
    // 3 saniye sonra otomatik kapat
    setTimeout(() => {
      showSuccessModal.value = false
    }, 3000)
    
    // Formu temizle
    formData.name = ''
    formData.company = ''
    formData.email = ''
    formData.phone = ''
    formData.service = ''
    formData.message = ''
    formData.kvkk = false
  } catch (error) {
    console.error('Form gönderimi hatası:', error)
    showErrorModal.value = true
  }
}

onMounted(async () => {
  // Click outside handler
  const handleClickOutside = (e: MouseEvent) => {
    const selectEl = document.querySelector('.custom-select')
    if (selectEl && !selectEl.contains(e.target as Node)) {
      isServiceDropdownOpen.value = false
      serviceSearch.value = ''
    }
  }
  
  document.addEventListener('click', handleClickOutside)

  try {
    // İletişim bilgilerini yükle
    const settingsResponse = await $fetch('http://localhost:4000/api/settings')
    if (settingsResponse) {
      contactInfo.value = settingsResponse as ContactInfo
    }
  } catch (error) {
    console.error('İletişim bilgileri yüklenemedi:', error)
  }

  try {
    // Hizmetleri yükle
    const servicesResponse = await $fetch('http://localhost:4000/api/services')
    console.log('Services Response:', servicesResponse)
    if (Array.isArray(servicesResponse)) {
      services.value = servicesResponse
      console.log('Services loaded:', services.value)
    } else {
      console.warn('Services response is not an array:', servicesResponse)
    }
  } catch (error) {
    console.error('Hizmetler yüklenemedi:', error)
  }

  try {
    // SSS'leri yükle
    const faqResponse = await $fetch('http://localhost:4000/api/faq')
    if (Array.isArray(faqResponse)) {
      faqs.value = faqResponse
    }
  } catch (error) {
    console.error('SSS yüklenemedi:', error)
  }

  // Cleanup
  return () => {
    document.removeEventListener('click', handleClickOutside)
  }
})
</script>

<style scoped>
/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: white;
  border-radius: 12px;
  padding: 40px 30px;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-icon {
  font-size: 56px;
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
}

.modal-success .modal-icon {
  color: #28a745;
}

.modal-error .modal-icon {
  color: #dc3545;
}

.modal-title {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
}

.modal-success .modal-title {
  color: #28a745;
}

.modal-error .modal-title {
  color: #dc3545;
}

.modal-message {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.modal-btn {
  background: linear-gradient(135deg, #00264d 0%, #003d7a 100%);
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 140px;
}

.modal-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 38, 77, 0.3);
}

.modal-btn:active {
  transform: translateY(0);
}

/* Modern Select Styles - Like the reference image */
.select-container {
  position: relative;
  width: 100%;
}

.modern-select {
  width: 100%;
  padding: 12px 40px 12px 16px;
  font-size: 15px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: white;
  color: #333;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  transition: all 0.25s ease;
}

.modern-select:hover {
  border-color: #b3b3b3;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.modern-select:focus {
  outline: none;
  border-color: #00264d;
  box-shadow: 0 0 0 2px rgba(0, 38, 77, 0.15);
  background-color: #fafafa;
}

.modern-select option {
  background: white;
  color: #333;
  padding: 8px 12px;
  border: none;
}

.modern-select option:hover {
  background: linear-gradient(#00264d, #00264d);
  background-color: #00264d !important;
  color: white !important;
}

.modern-select option:checked {
  background: linear-gradient(#00264d, #00264d);
  background-color: #00264d !important;
  color: white !important;
}

.select-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #666;
  pointer-events: none;
  flex-shrink: 0;
}

.modern-select:disabled {
  background-color: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

/* Custom Select Dropdown Styles */
.custom-select {
  position: relative;
  width: 100%;
}

.select-trigger {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.25s ease;
  font-size: 15px;
}

.select-trigger:hover {
  border-color: #b3b3b3;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.select-trigger.active {
  border-color: #00264d;
  box-shadow: 0 0 0 2px rgba(0, 38, 77, 0.15);
}

.select-label {
  color: #333;
  font-weight: 500;
  flex: 1;
}

.select-trigger:hover .select-label {
  color: #00264d;
}

.chevron-icon {
  width: 18px;
  height: 18px;
  color: #666;
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.chevron-icon.open {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  background: white;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  z-index: 1000;
  max-height: 300px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.select-search {
  padding: 8px 12px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.select-search i {
  color: #999;
  font-size: 14px;
  flex-shrink: 0;
  pointer-events: none;
}

.search-input {
  flex: 1;
  padding: 6px 8px;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: #00264d;
  box-shadow: 0 0 0 2px rgba(0, 38, 77, 0.1);
}

.select-options {
  flex: 1;
  overflow-y: auto;
  padding: 4px 0;
}

.select-options::-webkit-scrollbar {
  width: 6px;
}

.select-options::-webkit-scrollbar-track {
  background: transparent;
}

.select-options::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

.select-options::-webkit-scrollbar-thumb:hover {
  background: #999;
}

.select-option {
  padding: 10px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background-color 0.15s ease;
  color: #333;
  font-size: 14px;
}

.select-option:hover {
  background-color: #f0f5ff;
}

.select-option.selected {
  background-color: #e6f0ff;
  color: #00264d;
  font-weight: 500;
}

.select-option i {
  color: #00264d;
  font-size: 16px;
}

.option-label {
  flex: 1;
}

.select-empty {
  padding: 16px;
  text-align: center;
  color: #999;
  font-size: 14px;
}
</style>
