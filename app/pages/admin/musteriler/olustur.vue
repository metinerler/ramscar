<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const router = useRouter()
const route = useRoute()

const editingId = computed(() => route.query.id as string | undefined)
const saving = ref(false)
const loading = ref(false)
const activeTab = ref<'genel' | 'vergi' | 'notlar'>('genel')

const form = reactive({
  name: '', company: '', contactPerson: '',
  phone: '', email: '', city: '',
  address: '',
  taxNumber: '', taxOffice: '',
  notes: '', isActive: true,
})

const cityOptions = [
  'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya',
  'Gaziantep', 'Kayseri', 'Mersin', 'Eskişehir', 'Trabzon', 'Samsun', 'Denizli',
  'Diğer',
].map(c => ({ value: c, label: c }))

const tabs = [
  { key: 'genel', label: 'Genel Bilgiler', icon: 'bi-person-lines-fill' },
  { key: 'vergi', label: 'Vergi / Fatura', icon: 'bi-receipt' },
  { key: 'notlar', label: 'Notlar & Durum', icon: 'bi-sticky' },
]

const tabErrors = computed(() => ({
  genel: !form.name,
}))

const loadCustomer = async () => {
  if (!editingId.value) return
  loading.value = true
  try {
    const c = await authFetch<any>(`/customers/${editingId.value}`)
    Object.assign(form, {
      name: c.name || '', company: c.company || '', contactPerson: c.contactPerson || '',
      phone: c.phone || '', email: c.email || '', city: c.city || '',
      address: c.address || '', taxNumber: c.taxNumber || '', taxOffice: c.taxOffice || '',
      notes: c.notes || '', isActive: c.isActive,
    })
  } finally { loading.value = false }
}

const save = async () => {
  if (!form.name.trim()) {
    toast.warning('Ad Soyad / Ünvan zorunludur')
    activeTab.value = 'genel'
    return
  }
  saving.value = true
  try {
    if (editingId.value) {
      await authFetch(`/customers/${editingId.value}`, { method: 'PUT', body: { ...form } })
      toast.success('Müşteri güncellendi')
      router.push(`/admin/musteriler/${editingId.value}`)
    } else {
      const created = await authFetch<any>('/customers', { method: 'POST', body: { ...form } })
      toast.success('Müşteri eklendi')
      router.push(`/admin/musteriler/${created.id}`)
    }
  } catch {
    toast.danger('Hata', 'Kayıt başarısız')
  } finally {
    saving.value = false
  }
}

await loadCustomer()
</script>

<template>
  <div>
    <!-- Header -->
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:1.5rem">
      <button class="btn-admin-icon" style="color:#64748b" @click="router.back()">
        <i class="bi bi-arrow-left" style="font-size:1.1rem"></i>
      </button>
      <div>
        <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:#1e293b">
          {{ editingId ? 'Müşteriyi Düzenle' : 'Yeni Müşteri Ekle' }}
        </h3>
        <p style="font-size:0.78rem;color:#94a3b8;margin:0.2rem 0 0">
          Müşteri bilgilerini sekmeler arasında doldurun
        </p>
      </div>
    </div>

    <div v-if="loading" style="display:flex;justify-content:center;padding:4rem">
      <span class="admin-spinner" style="width:28px;height:28px"></span>
    </div>

    <template v-else>
      <!-- Tab Bar -->
      <div class="mu-form-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="mu-form-tab"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key as any"
        >
          <i :class="`bi ${tab.icon}`"></i>
          {{ tab.label }}
          <span v-if="tab.key === 'genel' && tabErrors.genel && form.name === ''" class="mu-tab-dot"></span>
        </button>
      </div>

      <!-- Tab Content -->
      <div class="admin-card mu-form-card">

        <!-- Genel Bilgiler -->
        <div v-show="activeTab === 'genel'" class="mu-tab-pane">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="admin-form-label">Ad Soyad / Ünvan <span class="mu-required">*</span></label>
              <input
                v-model="form.name"
                class="admin-input"
                placeholder="Ahmet Yılmaz"
                autofocus
              />
              <div v-if="!form.name && activeTab === 'genel'" class="mu-hint">Bu alan zorunludur</div>
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Firma Adı</label>
              <input v-model="form.company" class="admin-input" placeholder="ABC Otomotiv Ltd. Şti." />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Yetkili Kişi</label>
              <input v-model="form.contactPerson" class="admin-input" placeholder="Satın alma müdürü, muhasebe vb." />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Telefon</label>
              <input v-model="form.phone" class="admin-input" type="tel" placeholder="0532 000 00 00" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">E-Posta</label>
              <input v-model="form.email" class="admin-input" type="email" placeholder="info@firma.com" />
            </div>
            <div class="col-md-6">
              <label class="admin-form-label">Şehir</label>
              <AdminSelect v-model="form.city" :options="cityOptions" placeholder="Şehir seçin" />
            </div>
            <div class="col-12">
              <label class="admin-form-label">Adres</label>
              <textarea
                v-model="form.address"
                class="admin-textarea"
                rows="3"
                placeholder="Cadde, sokak, bina no, daire..."
              ></textarea>
            </div>
          </div>

          <div class="mu-tab-nav">
            <div></div>
            <button class="btn-admin btn-admin-primary" @click="activeTab = 'vergi'">
              Sonraki: Vergi / Fatura <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <!-- Vergi / Fatura -->
        <div v-show="activeTab === 'vergi'" class="mu-tab-pane">
          <div style="max-width:560px">
            <div class="mu-section-info">
              <i class="bi bi-info-circle"></i>
              Fatura kesilecek müşteriler için vergi bilgilerini doldurun. Bireysel müşterilerde TC Kimlik No girilebilir.
            </div>
            <div class="row g-3" style="margin-top:0">
              <div class="col-md-6">
                <label class="admin-form-label">Vergi No / TC Kimlik No</label>
                <input v-model="form.taxNumber" class="admin-input" placeholder="1234567890" />
              </div>
              <div class="col-md-6">
                <label class="admin-form-label">Vergi Dairesi</label>
                <input v-model="form.taxOffice" class="admin-input" placeholder="Kadıköy V.D." />
              </div>
            </div>
          </div>

          <div class="mu-tab-nav">
            <button class="btn-admin btn-admin-outline" @click="activeTab = 'genel'">
              <i class="bi bi-arrow-left"></i> Önceki
            </button>
            <button class="btn-admin btn-admin-primary" @click="activeTab = 'notlar'">
              Sonraki: Notlar & Durum <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        <!-- Notlar & Durum -->
        <div v-show="activeTab === 'notlar'" class="mu-tab-pane">
          <div style="max-width:600px">
            <div class="row g-3">
              <div class="col-12">
                <label class="admin-form-label">Notlar</label>
                <textarea
                  v-model="form.notes"
                  class="admin-textarea"
                  rows="5"
                  placeholder="Ödeme koşulları, özel anlaşmalar, hatırlatmalar..."
                ></textarea>
              </div>
              <div class="col-12">
                <div class="mu-status-toggle" :class="{ active: form.isActive }" @click="form.isActive = !form.isActive">
                  <div class="mu-toggle-track">
                    <div class="mu-toggle-thumb"></div>
                  </div>
                  <div>
                    <div style="font-size:0.88rem;font-weight:600;color:#1e293b">
                      {{ form.isActive ? 'Aktif Müşteri' : 'Pasif Müşteri' }}
                    </div>
                    <div style="font-size:0.75rem;color:#94a3b8">
                      {{ form.isActive ? 'Müşteri aktif olarak görünecek' : 'Pasif müşteriler listelerde gizlenebilir' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mu-tab-nav">
            <button class="btn-admin btn-admin-outline" @click="activeTab = 'vergi'">
              <i class="bi bi-arrow-left"></i> Önceki
            </button>
            <button class="btn-admin btn-admin-success" :disabled="saving" @click="save">
              <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
              <template v-else>
                <i class="bi bi-check-lg"></i>
                {{ editingId ? 'Güncelle' : 'Müşteriyi Kaydet' }}
              </template>
            </button>
          </div>
        </div>

      </div>

      <!-- Bottom Save Bar -->
      <div class="mu-save-bar">
        <div style="font-size:0.8rem;color:#94a3b8">
          <i class="bi bi-check-circle" style="color:#10b981;margin-right:4px"></i>
          Değişiklikler otomatik kaydedilmez
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-admin btn-admin-outline" @click="router.back()">İptal</button>
          <button class="btn-admin btn-admin-success" :disabled="saving" @click="save">
            <span v-if="saving" class="admin-spinner" style="width:13px;height:13px"></span>
            <template v-else>
              <i class="bi bi-check-lg"></i>
              {{ editingId ? 'Güncelle' : 'Kaydet' }}
            </template>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.mu-form-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 0;
  border-bottom: none;
  padding: 0;
}

.mu-form-tab {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  font-size: 0.83rem;
  font-weight: 600;
  color: #64748b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-bottom: none;
  border-radius: 10px 10px 0 0;
  cursor: pointer;
  position: relative;
  transition: all .15s;
}

.mu-form-tab:hover {
  color: #374151;
  background: #f1f5f9;
}

.mu-form-tab.active {
  color: #c1121f;
  background: #fff;
  border-color: #e2e8f0;
  border-bottom-color: #fff;
  z-index: 1;
  margin-bottom: -1px;
}

.mu-tab-dot {
  position: absolute;
  top: 6px;
  right: 8px;
  width: 6px;
  height: 6px;
  background: #ef4444;
  border-radius: 50%;
}

.mu-form-card {
  border-top-left-radius: 0;
  margin-top: 0;
  border-top: 1px solid #e2e8f0;
  padding: 2rem;
  position: relative;
  z-index: 0;
}

.mu-tab-pane {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.mu-tab-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #f1f5f9;
}

.mu-required {
  color: #ef4444;
}

.mu-hint {
  font-size: 0.73rem;
  color: #ef4444;
  margin-top: 4px;
}

.mu-section-info {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #eff6ff;
  color: #1d4ed8;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 0.8rem;
  line-height: 1.5;
  margin-bottom: 1.25rem;
}

.mu-status-toggle {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all .15s;
  user-select: none;
}

.mu-status-toggle.active {
  border-color: #10b981;
  background: #f0fdf4;
}

.mu-toggle-track {
  width: 44px;
  height: 24px;
  border-radius: 12px;
  background: #e2e8f0;
  position: relative;
  transition: background .2s;
  flex-shrink: 0;
}

.mu-status-toggle.active .mu-toggle-track {
  background: #10b981;
}

.mu-toggle-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,.2);
  transition: transform .2s;
}

.mu-status-toggle.active .mu-toggle-thumb {
  transform: translateX(20px);
}

.mu-save-bar {
  position: fixed;
  bottom: 0;
  right: 0;
  left: 260px;
  background: #fff;
  border-top: 1px solid #e2e8f0;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
  box-shadow: 0 -4px 16px rgba(0,0,0,.06);
}

.btn-admin-success {
  background: #10b981;
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background .15s;
}

.btn-admin-success:hover:not(:disabled) { background: #059669; }
.btn-admin-success:disabled { opacity: .6; cursor: not-allowed; }
</style>
