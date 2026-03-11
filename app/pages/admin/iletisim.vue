<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { uploadImage, uploading, resolveImageUrl } = useImageUpload()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const saving = ref(false)
const activeTab = ref('contact')
const settings = ref<Record<string, any>>({})

const loadSettings = async () => {
  try {
    settings.value = await $fetch<Record<string, any>>(`${apiBase}/settings`)
  } catch { /* ignore */ }
}

await loadSettings()

const save = async () => {
  saving.value = true
  try {
    await authFetch('/settings', { method: 'PUT', body: settings.value })
    toast.success('Kaydedildi')
  } finally {
    saving.value = false
  }
}

const handleImageUpload = async (event: Event, field: string) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) settings.value[field] = url
}

const pageData = ref<Record<string, any>>({})

const loadPage = async () => {
  try {
    pageData.value = await $fetch<any>(`${apiBase}/pages/slug/iletisim`)
  } catch { /* ignore */ }
}

await loadPage()

const savePage = async () => {
  saving.value = true
  try {
    const content = pageData.value.content || {}
    if (pageData.value.id) {
      await authFetch(`/pages/${pageData.value.id}`, {
        method: 'PUT',
        body: { ...pageData.value, content }
      })
    } else {
      pageData.value = await authFetch('/pages', {
        method: 'POST',
        body: {
          slug: 'iletisim',
          title: 'İletişim',
          description: 'İletişim sayfası',
          heroTitle: pageData.value.heroTitle || 'İletişim',
          heroSubtitle: pageData.value.heroSubtitle || '',
          heroImage: pageData.value.heroImage || '',
          content,
          published: true,
        }
      })
    }
    toast.success('Kaydedildi')
  } finally {
    saving.value = false
  }
}

const saveAll = async () => {
  await save()
  await savePage()
}

const handleHeroImage = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) pageData.value.heroImage = url
}

const setContent = (key: string, value: string) => {
  if (!pageData.value.content) pageData.value.content = {}
  pageData.value.content[key] = value
}
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1rem">
      <h3>İletişim Sayfası Yönetimi</h3>
      <button class="btn-admin btn-admin-primary" :disabled="saving" @click="saveAll">
        <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
        <i v-else class="bi bi-check-lg"></i>Tümünü Kaydet
      </button>
    </div>

    <div class="admin-tabs">
      <button :class="['admin-tab', { active: activeTab === 'contact' }]" @click="activeTab = 'contact'">
        <i class="bi bi-telephone"></i>İletişim Bilgileri
      </button>
      <button :class="['admin-tab', { active: activeTab === 'hero' }]" @click="activeTab = 'hero'">
        <i class="bi bi-image"></i>Hero Alanı
      </button>
      <button :class="['admin-tab', { active: activeTab === 'form' }]" @click="activeTab = 'form'">
        <i class="bi bi-ui-checks"></i>Form Ayarları
      </button>
    </div>

    <div v-if="activeTab === 'contact'" class="admin-card" style="padding:1.25rem">
      <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Adres ve İletişim</h6>
      <div class="row g-3">
        <div class="col-12">
          <label class="admin-form-label">Adres</label>
          <textarea v-model="settings.address" class="admin-textarea" rows="2" placeholder="Firma adresi"></textarea>
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Telefon 1</label>
          <input v-model="settings.phone1" class="admin-input" placeholder="+90 212 000 00 00" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Telefon 2</label>
          <input v-model="settings.phone2" class="admin-input" placeholder="+90 212 000 00 00" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">E-posta 1</label>
          <input v-model="settings.email1" class="admin-input" placeholder="bilgi@ramscar.com.tr" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">E-posta 2</label>
          <input v-model="settings.email2" class="admin-input" placeholder="destek@ramscar.com.tr" />
        </div>
      </div>

      <h6 style="font-weight:600;margin-bottom:0.85rem;margin-top:1.5rem;font-size:0.88rem">Çalışma Saatleri</h6>
      <div class="row g-3">
        <div class="col-md-6">
          <label class="admin-form-label">Hafta İçi</label>
          <input v-model="settings.workingHoursWeekday" class="admin-input" placeholder="09:00 - 18:00" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Acil Durum / Hafta Sonu</label>
          <input v-model="settings.workingHoursEmergency" class="admin-input" placeholder="7/24 Hizmet" />
        </div>
      </div>

      <h6 style="font-weight:600;margin-bottom:0.85rem;margin-top:1.5rem;font-size:0.88rem">Google Harita</h6>
      <div class="row g-3">
        <div class="col-12">
          <label class="admin-form-label">Harita Embed URL</label>
          <input v-model="settings.mapEmbedUrl" class="admin-input" placeholder="https://www.google.com/maps/embed?..." />
          <small style="color:#94a3b8;font-size:0.75rem">Google Maps'ten "Yerleştir" bağlantısındaki src URL'sini yapıştırın</small>
        </div>
        <div v-if="settings.mapEmbedUrl" class="col-12">
          <label class="admin-form-label">Önizleme</label>
          <iframe :src="settings.mapEmbedUrl" width="100%" height="200" style="border:0; border-radius: 8px;" loading="lazy"></iframe>
        </div>
      </div>

      <h6 style="font-weight:600;margin-bottom:0.85rem;margin-top:1.5rem;font-size:0.88rem">Sosyal Medya</h6>
      <div class="row g-3">
        <div class="col-md-4">
          <label class="admin-form-label">Instagram</label>
          <input v-model="settings.socialMedia[0]" class="admin-input" placeholder="https://instagram.com/..." />
        </div>
        <div class="col-md-4">
          <label class="admin-form-label">LinkedIn</label>
          <input v-model="settings.socialMedia[1]" class="admin-input" placeholder="https://linkedin.com/..." />
        </div>
        <div class="col-md-4">
          <label class="admin-form-label">YouTube</label>
          <input v-model="settings.socialMedia[2]" class="admin-input" placeholder="https://youtube.com/..." />
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'hero'" class="admin-card" style="padding:1.25rem">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="admin-form-label">Hero Başlık</label>
          <input v-model="pageData.heroTitle" class="admin-input" placeholder="İletişim" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Hero Alt Başlık</label>
          <input v-model="pageData.heroSubtitle" class="admin-input" placeholder="Bizimle iletişime geçin" />
        </div>
        <div class="col-12">
          <label class="admin-form-label">Hero Arka Plan Görseli</label>
          <input type="file" class="admin-input" accept="image/*" @change="handleHeroImage" />
          <div v-if="pageData.heroImage" style="margin-top:0.5rem">
            <img :src="resolveImageUrl(pageData.heroImage)" style="max-height:120px;border-radius:8px" />
          </div>
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Rozet 1 Metni</label>
          <input :value="(pageData.content || {}).badge1 || 'Hızlı İletişim'" class="admin-input" @input="setContent('badge1', ($event.target as HTMLInputElement).value)" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Rozet 2 Metni</label>
          <input :value="(pageData.content || {}).badge2 || '7/24 Destek'" class="admin-input" @input="setContent('badge2', ($event.target as HTMLInputElement).value)" />
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'form'" class="admin-card" style="padding:1.25rem">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="admin-form-label">Form Başlık</label>
          <input :value="(pageData.content || {}).formTitle || 'Teklif Talebi Formu'" class="admin-input" @input="setContent('formTitle', ($event.target as HTMLInputElement).value)" />
        </div>
        <div class="col-12">
          <label class="admin-form-label">Form Açıklama</label>
          <textarea :value="(pageData.content || {}).formDescription || ''" class="admin-textarea" rows="2" @input="setContent('formDescription', ($event.target as HTMLTextAreaElement).value)"></textarea>
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Başarı Mesajı Başlık</label>
          <input :value="(pageData.content || {}).successTitle || 'Teklifiniz Gönderildi!'" class="admin-input" @input="setContent('successTitle', ($event.target as HTMLInputElement).value)" />
        </div>
        <div class="col-md-6">
          <label class="admin-form-label">Başarı Mesajı Açıklama</label>
          <input :value="(pageData.content || {}).successMessage || ''" class="admin-input" @input="setContent('successMessage', ($event.target as HTMLInputElement).value)" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
