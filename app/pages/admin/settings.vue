<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const loading = ref(true)
const saving = ref(false)
const savedMsg = ref('')
const activeTab = ref('hero')

const tabs = [
  { id: 'hero', label: 'Hero', icon: 'bi bi-house' },
  { id: 'expertise', label: 'Uzman Kadro', icon: 'bi bi-people' },
  { id: 'services-section', label: 'Hizmetler Metni', icon: 'bi bi-briefcase' },
  { id: 'contact', label: 'İletişim', icon: 'bi bi-telephone' },
  { id: 'footer', label: 'Footer', icon: 'bi bi-layout-text-window-reverse' },
]

const form = reactive<Record<string, any>>({
  siteName: '',
  heroTitleLight: '',
  heroTitleBold: '',
  heroSubtitle: '',
  heroImage: '',
  heroFeatures: [],
  expertiseLabel: '',
  expertiseTitleLight: '',
  expertiseTitleDark: '',
  expertiseDescription: '',
  expertiseImage: '',
  expertiseFeatures: [],
  servicesLabel: '',
  servicesTitle: '',
  servicesDescription: '',
  servicesImage: '',
  address: '',
  phone1: '',
  phone2: '',
  email1: '',
  email2: '',
  workingHoursWeekday: '',
  workingHoursEmergency: '',
  mapEmbedUrl: '',
  footerText: '',
  footerDescription: '',
})

onMounted(async () => {
  try {
    const data = await $fetch<any>(`${apiBase}/settings`)
    Object.assign(form, {
      ...data,
      heroFeatures: data.heroFeatures ?? [],
      expertiseFeatures: data.expertiseFeatures ?? [],
    })
  } finally {
    loading.value = false
  }
})

const addHeroFeature = () => {
  form.heroFeatures.push({ icon: 'bi-star', title: '', subtitle: '' })
}
const addExpertiseFeature = () => {
  form.expertiseFeatures.push({ icon: 'bi-star', title: '', subtitle: '' })
}

const save = async () => {
  saving.value = true
  savedMsg.value = ''
  try {
    await authFetch('/settings', { method: 'PUT', body: form })
    savedMsg.value = 'Ayarlar başarıyla kaydedildi.'
    setTimeout(() => (savedMsg.value = ''), 3000)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1rem">
      <h3>Site Ayarları</h3>
      <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
        <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
        <i v-else class="bi bi-check-lg"></i>Kaydet
      </button>
    </div>

    <div v-if="loading" style="text-align:center;padding:3rem">
      <div class="admin-spinner"></div>
    </div>

    <div v-else>
      <div v-if="savedMsg" style="background:#dcfce7;color:#166534;padding:0.5rem 0.85rem;border-radius:8px;font-size:0.82rem;margin-bottom:0.85rem;display:flex;align-items:center;gap:0.4rem">
        <i class="bi bi-check-circle"></i>{{ savedMsg }}
      </div>

      <div class="admin-tabs">
        <button v-for="tab in tabs" :key="tab.id" class="admin-tab" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
          <i :class="tab.icon"></i>{{ tab.label }}
        </button>
      </div>

      <div v-if="activeTab === 'hero'">
        <div class="admin-card" style="padding:1.25rem;margin-bottom:0.85rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Ana Sayfa Hero Bölümü</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="admin-form-label">Başlık (ince)</label>
              <input v-model="form.heroTitleLight" class="admin-input" placeholder="Otomotiv Filtre Üretiminde" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Başlık (kalın)</label>
              <input v-model="form.heroTitleBold" class="admin-input" placeholder="Güvenilir Tedarikçi" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Alt Başlık / Açıklama</label>
              <textarea v-model="form.heroSubtitle" class="admin-textarea" rows="3"></textarea>
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Hero Resim URL</label>
              <input v-model="form.heroImage" class="admin-input" placeholder="/hero1.png" />
            </div>
          </div>
        </div>
        <div class="admin-card" style="padding:1.25rem">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem">
            <h6 style="font-weight:600;font-size:0.88rem;margin:0">Hero Özellik Kartları</h6>
            <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addHeroFeature">
              <i class="bi bi-plus"></i> Ekle
            </button>
          </div>
          <div v-for="(f, i) in form.heroFeatures" :key="i" class="row g-2 mb-2 align-items-center">
            <div class="col-md-3">
              <AdminIconPicker v-model="f.icon" />
            </div>
            <div class="col-md-4">
              <input v-model="f.title" class="admin-input" placeholder="Başlık" />
            </div>
            <div class="col-md-4">
              <input v-model="f.subtitle" class="admin-input" placeholder="Alt başlık" />
            </div>
            <div class="col-md-1">
              <button class="btn-admin-icon danger" @click="form.heroFeatures.splice(i, 1)">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'expertise'">
        <div class="admin-card" style="padding:1.25rem;margin-bottom:0.85rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Uzman Kadro Bölümü</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="admin-form-label">Üst Etiket</label>
              <input v-model="form.expertiseLabel" class="admin-input" placeholder="◆ Neden Bizi Seçmelisiniz" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Başlık (ince)</label>
              <input v-model="form.expertiseTitleLight" class="admin-input" placeholder="Her Adımda" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Başlık (kalın)</label>
              <input v-model="form.expertiseTitleDark" class="admin-input" placeholder="Güvenilir Destek" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Resim URL</label>
              <input v-model="form.expertiseImage" class="admin-input" placeholder="/an3.png" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Açıklama</label>
              <textarea v-model="form.expertiseDescription" class="admin-textarea" rows="3"></textarea>
            </div>
          </div>
        </div>
        <div class="admin-card" style="padding:1.25rem">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem">
            <h6 style="font-weight:600;font-size:0.88rem;margin:0">Özellik Kartları</h6>
            <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addExpertiseFeature">
              <i class="bi bi-plus"></i> Ekle
            </button>
          </div>
          <div v-for="(f, i) in form.expertiseFeatures" :key="i" class="row g-2 mb-2 align-items-center">
            <div class="col-md-3">
              <AdminIconPicker v-model="f.icon" />
            </div>
            <div class="col-md-4">
              <input v-model="f.title" class="admin-input" placeholder="Başlık" />
            </div>
            <div class="col-md-4">
              <input v-model="f.subtitle" class="admin-input" placeholder="Alt başlık" />
            </div>
            <div class="col-md-1">
              <button class="btn-admin-icon danger" @click="form.expertiseFeatures.splice(i, 1)">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'services-section'">
        <div class="admin-card" style="padding:1.25rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Hizmetler Bölümü Metni</h6>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="admin-form-label">Üst Etiket</label>
              <input v-model="form.servicesLabel" class="admin-input" placeholder="◆ ramscar" />
            </div>
            <div class="col-md-8">
              <label class="admin-form-label">Başlık</label>
              <input v-model="form.servicesTitle" class="admin-input" placeholder="Üretim ve Çözüm Alanlarımız" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Açıklama</label>
              <textarea v-model="form.servicesDescription" class="admin-textarea" rows="3"></textarea>
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Resim URL</label>
              <input v-model="form.servicesImage" class="admin-input" placeholder="/as1.png" />
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'contact'">
        <div class="admin-card" style="padding:1.25rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">İletişim Bilgileri</h6>
          <div class="row g-3">
            <div class="col-12">
              <label class="admin-form-label">Adres</label>
              <textarea v-model="form.address" class="admin-textarea" rows="2"></textarea>
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Telefon 1</label>
              <input v-model="form.phone1" class="admin-input" placeholder="+90 (212) 555 0000" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Telefon 2</label>
              <input v-model="form.phone2" class="admin-input" placeholder="+90 (555) 123 4567" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">E-posta 1</label>
              <input v-model="form.email1" class="admin-input" type="email" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">E-posta 2</label>
              <input v-model="form.email2" class="admin-input" type="email" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Mesai Saatleri (Hafta İçi)</label>
              <input v-model="form.workingHoursWeekday" class="admin-input" placeholder="09:00 - 18:00" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Acil Destek Saatleri</label>
              <input v-model="form.workingHoursEmergency" class="admin-input" placeholder="7/24 Hizmet" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Google Maps Embed URL</label>
              <input v-model="form.mapEmbedUrl" class="admin-input" />
            </div>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'footer'">
        <div class="admin-card" style="padding:1.25rem">
          <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Footer Bilgileri</h6>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="admin-form-label">Site Adı</label>
              <input v-model="form.siteName" class="admin-input" placeholder="RAMSCAR" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Footer Açıklaması</label>
              <textarea v-model="form.footerDescription" class="admin-textarea" rows="2"></textarea>
            </div>
            <div class="col-12">
              <label class="admin-form-label">Telif Hakkı Metni</label>
              <input v-model="form.footerText" class="admin-input" placeholder="Tüm hakları saklıdır." />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
