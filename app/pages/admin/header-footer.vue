<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { uploadImage, uploading, resolveImageUrl } = useImageUpload()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const saving = ref(false)
const activeTab = ref('header')
const settings = ref<Record<string, any>>({})

const loadSettings = async () => {
  try {
    settings.value = await $fetch<Record<string, any>>(`${apiBase}/settings`)
    if (!settings.value.socialMedia) settings.value.socialMedia = ['', '', '', '']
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

const handleLogoUpload = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) settings.value.headerLogo = url
}

const handleFaviconUpload = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) settings.value.favicon = url
}
</script>

<template>
  <div>
    <div class="admin-tabs" style="margin-bottom:1.25rem">
      <button :class="['admin-tab', { active: activeTab === 'header' }]" @click="activeTab = 'header'">
        <i class="bi bi-layout-text-window"></i> Header
      </button>
      <button :class="['admin-tab', { active: activeTab === 'footer' }]" @click="activeTab = 'footer'">
        <i class="bi bi-layout-text-window-reverse"></i> Footer
      </button>
      <button :class="['admin-tab', { active: activeTab === 'colors' }]" @click="activeTab = 'colors'">
        <i class="bi bi-palette"></i> Renkler
      </button>
      <button :class="['admin-tab', { active: activeTab === 'social' }]" @click="activeTab = 'social'">
        <i class="bi bi-share"></i> Sosyal Medya
      </button>
    </div>

    <div v-if="activeTab === 'header'" class="admin-card">
      <div class="p-4">
        <h6 class="admin-form-section">Logo ve Site Kimliği</h6>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Site Adı</label>
            <input v-model="settings.siteName" class="admin-input" placeholder="RAMSCAR" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Site Sloganı</label>
            <input v-model="settings.siteTagline" class="admin-input" placeholder="Otomotiv yedek parça" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Logo Yükle</label>
            <input type="file" class="admin-input" accept="image/*" @change="handleLogoUpload" />
            <div v-if="settings.headerLogo" class="mt-2">
              <img :src="resolveImageUrl(settings.headerLogo)" style="max-height:60px;border-radius:8px" />
            </div>
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Favicon Yükle</label>
            <input type="file" class="admin-input" accept="image/*" @change="handleFaviconUpload" />
            <div v-if="settings.favicon" class="mt-2">
              <img :src="resolveImageUrl(settings.favicon)" style="max-height:32px;border-radius:4px" />
            </div>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Header Yanı Metin</label>
            <input v-model="settings.headerText" class="admin-input" placeholder="Logo yanındaki metin" />
          </div>
        </div>

        <h6 class="admin-form-section" style="margin-top:1.5rem">Üst Bar Bilgileri</h6>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Telefon (üst bar)</label>
            <input v-model="settings.phone1" class="admin-input" placeholder="+90 212 000 00 00" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">E-posta (üst bar)</label>
            <input v-model="settings.email1" class="admin-input" placeholder="bilgi@ramscar.com.tr" />
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'footer'" class="admin-card">
      <div class="p-4">
        <h6 class="admin-form-section">Footer İçerik</h6>
        <div class="row g-3">
          <div class="col-12">
            <label class="admin-form-label">Footer Açıklama</label>
            <textarea v-model="settings.footerDescription" class="admin-textarea" rows="3" placeholder="Footer altındaki firma açıklaması"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Footer Alt Metin</label>
            <input v-model="settings.footerText" class="admin-input" placeholder="© 2024 RamsCar" />
          </div>
        </div>

        <h6 class="admin-form-section" style="margin-top:1.5rem">Destek Kartı</h6>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label">Destek Telefon</label>
            <input v-model="settings.phone1" class="admin-input" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Destek E-posta</label>
            <input v-model="settings.email1" class="admin-input" />
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'colors'" class="admin-card">
      <div class="p-4">
        <h6 class="admin-form-section">Header Renkleri</h6>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="admin-form-label">Arka Plan Rengi</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.headerBgColor" class="admin-color-swatch" />
              <input v-model="settings.headerBgColor" class="admin-color-hex" placeholder="#ffffff" />
            </div>
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Metin Rengi</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.headerTextColor" class="admin-color-swatch" />
              <input v-model="settings.headerTextColor" class="admin-color-hex" placeholder="#333333" />
            </div>
          </div>
        </div>

        <h6 class="admin-form-section" style="margin-top:1.5rem">Footer Renkleri</h6>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="admin-form-label">Arka Plan Rengi</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.footerBgColor" class="admin-color-swatch" />
              <input v-model="settings.footerBgColor" class="admin-color-hex" placeholder="#ffffff" />
            </div>
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Metin Rengi</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.footerTextColor" class="admin-color-swatch" />
              <input v-model="settings.footerTextColor" class="admin-color-hex" placeholder="#333333" />
            </div>
          </div>
        </div>

        <h6 class="admin-form-section" style="margin-top:1.5rem">Buton Renkleri</h6>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="admin-form-label">Birincil Buton</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.primaryButtonColor" class="admin-color-swatch" />
              <input v-model="settings.primaryButtonColor" class="admin-color-hex" placeholder="#1e40af" />
            </div>
          </div>
          <div class="col-md-4">
            <label class="admin-form-label">Hover Rengi</label>
            <div class="admin-color-picker">
              <input type="color" v-model="settings.primaryButtonHoverColor" class="admin-color-swatch" />
              <input v-model="settings.primaryButtonHoverColor" class="admin-color-hex" placeholder="#1e3a8a" />
            </div>
          </div>
        </div>

        <h6 class="admin-form-section" style="margin-top:1.5rem">Önizleme</h6>
        <div class="preview-row">
          <div class="preview-box" :style="{ background: settings.headerBgColor || '#fff', color: settings.headerTextColor || '#333' }">
            <strong>Header</strong> — Metin renk örneği
          </div>
          <div class="preview-box" :style="{ background: settings.footerBgColor || '#fff', color: settings.footerTextColor || '#333' }">
            <strong>Footer</strong> — Metin renk örneği
          </div>
          <div class="preview-box" style="background:#f8fafc">
            <button class="btn-admin" :style="{ background: settings.primaryButtonColor || '#1e40af', color: '#fff', border: 'none' }">Buton Önizleme</button>
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'social'" class="admin-card">
      <div class="p-4">
        <h6 class="admin-form-section">Sosyal Medya Linkleri</h6>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="admin-form-label"><i class="bi bi-instagram"></i> Instagram</label>
            <input v-model="settings.socialMedia[0]" class="admin-input" placeholder="https://instagram.com/..." />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label"><i class="bi bi-linkedin"></i> LinkedIn</label>
            <input v-model="settings.socialMedia[1]" class="admin-input" placeholder="https://linkedin.com/..." />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label"><i class="bi bi-youtube"></i> YouTube</label>
            <input v-model="settings.socialMedia[2]" class="admin-input" placeholder="https://youtube.com/..." />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label"><i class="bi bi-twitter-x"></i> X (Twitter)</label>
            <input v-model="settings.socialMedia[3]" class="admin-input" placeholder="https://twitter.com/..." />
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-form-section { font-weight: 600; font-size: 0.9rem; color: #1e293b; margin-bottom: 0.75rem; }
.admin-card-footer { display: flex; justify-content: flex-end; padding: 1rem 1.5rem; border-top: 1px solid #f1f5f9; }
.preview-row { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.preview-box { padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 0.85rem; }
</style>
