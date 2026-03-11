<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const { uploadImage, uploading, resolveImageUrl } = useImageUpload()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const saving = ref(false)
const activeTab = ref('hero')
const pageData = ref<Record<string, any>>({ content: {} })

const loadPage = async () => {
  try {
    pageData.value = await $fetch<any>(`${apiBase}/pages/slug/is-ortagi-ol`)
    if (!pageData.value.content) pageData.value.content = {}
  } catch {
    pageData.value = {
      slug: 'is-ortagi-ol',
      title: 'İş Ortağı Ol',
      heroTitle: 'RAMSCAR ile güçlü bir iş ortaklığı kurun',
      heroSubtitle: '',
      heroImage: '',
      content: {
        heroStats: [
          { value: '500+', label: 'Referans Ürün' },
          { value: 'OEM', label: 'Uyumlu Çalışma' },
          { value: 'B2B', label: 'Ticari Akış' },
        ],
        heroTags: ['Distribütörlük', 'Bayilik', 'Özel Marka', 'Toptan Alım'],
        partnerModels: [],
        advantages: [],
        steps: [],
        fitFor: [],
        requirements: [],
      },
      published: true,
    }
  }
}

await loadPage()

const c = computed(() => pageData.value.content || {})

const save = async () => {
  saving.value = true
  try {
    if (pageData.value.id) {
      await authFetch(`/pages/${pageData.value.id}`, { method: 'PUT', body: pageData.value })
    } else {
      pageData.value = await authFetch('/pages', { method: 'POST', body: pageData.value })
    }
    toast.success('Kaydedildi')
  } finally {
    saving.value = false
  }
}

const handleHeroImage = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  const url = await uploadImage(file)
  if (url) pageData.value.heroImage = url
}

const addItem = (key: string, template: Record<string, any>) => {
  if (!pageData.value.content[key]) pageData.value.content[key] = []
  pageData.value.content[key].push({ ...template })
}

const removeItem = (key: string, index: string | number) => {
  pageData.value.content[key]?.splice(index, 1)
}
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1rem">
      <h3>İş Ortağı Ol Sayfası</h3>
      <button class="btn-admin btn-admin-primary" :disabled="saving" @click="save">
        <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
        <i v-else class="bi bi-check-lg"></i>Kaydet
      </button>
    </div>

    <div class="admin-tabs">
      <button :class="['admin-tab', { active: activeTab === 'hero' }]" @click="activeTab = 'hero'">
        <i class="bi bi-flag"></i>Hero
      </button>
      <button :class="['admin-tab', { active: activeTab === 'models' }]" @click="activeTab = 'models'">
        <i class="bi bi-diagram-3"></i>Çalışma Modelleri
      </button>
      <button :class="['admin-tab', { active: activeTab === 'advantages' }]" @click="activeTab = 'advantages'">
        <i class="bi bi-stars"></i>Avantajlar
      </button>
      <button :class="['admin-tab', { active: activeTab === 'process' }]" @click="activeTab = 'process'">
        <i class="bi bi-arrow-repeat"></i>Başvuru Süreci
      </button>
      <button :class="['admin-tab', { active: activeTab === 'fit' }]" @click="activeTab = 'fit'">
        <i class="bi bi-people"></i>Kimler İçin &amp; Gereksinimler
      </button>
    </div>

    <div v-if="activeTab === 'hero'" class="admin-card" style="padding:1.25rem">
      <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Hero Bölümü</h6>
      <div class="row g-3">
        <div class="col-12">
          <label class="admin-form-label">Ana Başlık</label>
          <input v-model="pageData.heroTitle" class="admin-input" />
        </div>
        <div class="col-12">
          <label class="admin-form-label">Alt Açıklama</label>
          <textarea v-model="pageData.heroSubtitle" class="admin-textarea" rows="2"></textarea>
        </div>
        <div class="col-12">
          <label class="admin-form-label">Arka Plan Görseli</label>
          <input type="file" class="admin-input" accept="image/*" @change="handleHeroImage" />
          <div v-if="pageData.heroImage" style="margin-top:0.5rem">
            <img :src="resolveImageUrl(pageData.heroImage)" style="max-height:120px;border-radius:8px" />
          </div>
        </div>
      </div>

      <h6 style="font-weight:600;margin-bottom:0.85rem;margin-top:1.5rem;font-size:0.88rem">İstatistikler (Panel Kartı)</h6>
      <div v-for="(stat, i) in (c.heroStats || [])" :key="i" class="row g-2 mb-2 align-items-end">
        <div class="col-md-4"><input v-model="stat.value" class="admin-input" placeholder="500+" /></div>
        <div class="col-md-6"><input v-model="stat.label" class="admin-input" placeholder="Referans Ürün" /></div>
        <div class="col-md-2"><button class="btn-admin btn-admin-danger btn-admin-sm" style="width:100%" @click="removeItem('heroStats', i)"><i class="bi bi-trash"></i></button></div>
      </div>
      <button class="btn-admin btn-admin-outline btn-admin-sm" @click="addItem('heroStats', { value: '', label: '' })"><i class="bi bi-plus-lg"></i>İstatistik Ekle</button>

      <h6 style="font-weight:600;margin-bottom:0.85rem;margin-top:1.5rem;font-size:0.88rem">Etiketler</h6>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem">
        <span v-for="(tag, i) in (c.heroTags || [])" :key="i" class="badge-status badge-info" style="display:flex;align-items:center;gap:4px">
          <input v-model="c.heroTags[i]" style="border:0;background:transparent;width:120px;font-size:0.78rem;color:inherit" />
          <button class="btn-admin-icon danger" style="width:18px;height:18px;font-size:0.6rem" @click="c.heroTags.splice(i, 1)"><i class="bi bi-x"></i></button>
        </span>
      </div>
      <button class="btn-admin btn-admin-outline btn-admin-sm" @click="if(!c.heroTags) pageData.content.heroTags = []; c.heroTags.push('')"><i class="bi bi-plus-lg"></i>Etiket Ekle</button>
    </div>

    <div v-if="activeTab === 'models'" class="admin-card" style="padding:1.25rem">
      <div v-for="(model, i) in (c.partnerModels || [])" :key="i" class="array-item-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
          <span class="badge-status badge-info">Model {{ (i as number) + 1 }}</span>
          <button class="btn-admin-icon danger" @click="removeItem('partnerModels', i)"><i class="bi bi-trash"></i></button>
        </div>
        <div class="row g-2">
          <div class="col-md-2"><label class="admin-form-label">İkon</label><AdminIconPicker v-model="model.icon" /></div>
          <div class="col-md-4"><label class="admin-form-label">Başlık</label><input v-model="model.title" class="admin-input" /></div>
          <div class="col-md-6"><label class="admin-form-label">Not</label><input v-model="model.note" class="admin-input" /></div>
          <div class="col-12"><label class="admin-form-label">Açıklama</label><textarea v-model="model.description" class="admin-textarea" rows="2"></textarea></div>
        </div>
      </div>
      <button class="btn-admin btn-admin-outline" @click="addItem('partnerModels', { icon: 'bi-box', title: '', description: '', note: '' })"><i class="bi bi-plus-lg"></i>Model Ekle</button>
    </div>

    <div v-if="activeTab === 'advantages'" class="admin-card" style="padding:1.25rem">
      <div v-for="(adv, i) in (c.advantages || [])" :key="i" class="array-item-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
          <span class="badge-status badge-success">Avantaj {{ (i as number) + 1 }}</span>
          <button class="btn-admin-icon danger" @click="removeItem('advantages', i)"><i class="bi bi-trash"></i></button>
        </div>
        <div class="row g-2">
          <div class="col-md-2"><label class="admin-form-label">İkon</label><AdminIconPicker v-model="adv.icon" /></div>
          <div class="col-md-4"><label class="admin-form-label">Başlık</label><input v-model="adv.title" class="admin-input" /></div>
          <div class="col-12"><label class="admin-form-label">Açıklama</label><textarea v-model="adv.description" class="admin-textarea" rows="2"></textarea></div>
        </div>
      </div>
      <button class="btn-admin btn-admin-outline" @click="addItem('advantages', { icon: 'bi-star', title: '', description: '' })"><i class="bi bi-plus-lg"></i>Avantaj Ekle</button>
    </div>

    <div v-if="activeTab === 'process'" class="admin-card" style="padding:1.25rem">
      <div v-for="(step, i) in (c.steps || [])" :key="i" class="array-item-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
          <span class="badge-status badge-warning">Adım {{ (i as number) + 1 }}</span>
          <button class="btn-admin-icon danger" @click="removeItem('steps', i)"><i class="bi bi-trash"></i></button>
        </div>
        <div class="row g-2">
          <div class="col-md-2"><label class="admin-form-label">Faz</label><input v-model="step.phase" class="admin-input" placeholder="01" /></div>
          <div class="col-md-4"><label class="admin-form-label">Başlık</label><input v-model="step.title" class="admin-input" /></div>
          <div class="col-md-6"><label class="admin-form-label">Not</label><input v-model="step.note" class="admin-input" /></div>
          <div class="col-12"><label class="admin-form-label">Açıklama</label><textarea v-model="step.description" class="admin-textarea" rows="2"></textarea></div>
        </div>
      </div>
      <button class="btn-admin btn-admin-outline" @click="addItem('steps', { phase: '', title: '', description: '', note: '' })"><i class="bi bi-plus-lg"></i>Adım Ekle</button>
    </div>

    <div v-if="activeTab === 'fit'" class="admin-card" style="padding:1.25rem">
      <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Kimler İçin Uygun</h6>
      <div v-for="(item, i) in (c.fitFor || [])" :key="i" class="array-item-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
          <span class="badge-status badge-info">{{ (i as number) + 1 }}</span>
          <button class="btn-admin-icon danger" @click="removeItem('fitFor', i)"><i class="bi bi-trash"></i></button>
        </div>
        <div class="row g-2">
          <div class="col-md-2"><label class="admin-form-label">İkon</label><AdminIconPicker v-model="item.icon" /></div>
          <div class="col-md-4"><label class="admin-form-label">Başlık</label><input v-model="item.title" class="admin-input" /></div>
          <div class="col-12"><label class="admin-form-label">Açıklama</label><textarea v-model="item.description" class="admin-textarea" rows="2"></textarea></div>
        </div>
      </div>
      <button class="btn-admin btn-admin-outline" style="margin-bottom:1.5rem" @click="addItem('fitFor', { icon: 'bi-building', title: '', description: '' })"><i class="bi bi-plus-lg"></i>Madde Ekle</button>

      <h6 style="font-weight:600;margin-bottom:0.85rem;font-size:0.88rem">Gereksinimler Listesi</h6>
      <div v-for="(req, i) in (c.requirements || [])" :key="i" style="display:flex;gap:0.5rem;margin-bottom:0.5rem;align-items:center">
        <input v-model="c.requirements[i]" class="admin-input" />
        <button class="btn-admin-icon danger" @click="c.requirements.splice(i, 1)"><i class="bi bi-trash"></i></button>
      </div>
      <button class="btn-admin btn-admin-outline" @click="if(!c.requirements) pageData.content.requirements = []; c.requirements.push('')"><i class="bi bi-plus-lg"></i>Gereksinim Ekle</button>
    </div>
  </div>
</template>

<style scoped>
.array-item-card {
  border: 1px solid #f1f5f9;
  border-radius: 10px;
  padding: 0.85rem;
  margin-bottom: 0.75rem;
  background: #fafbfc;
}
</style>
