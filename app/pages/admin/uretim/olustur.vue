<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const toast = useToast()
const router = useRouter()

const saving = ref(false)
const activeTab = ref<'urun' | 'detay' | 'notlar'>('urun')
const products = ref<any[]>([])
const users = ref<any[]>([])
const categories = ref<string[]>([])

const form = reactive({
  productName: '',
  productCode: '',
  productId: '',
  category: '',
  quantity: 1,
  priority: 'normal',
  assignedTo: '',
  assignedName: '',
  dueDate: '',
  notes: '',
})

const prodOpen = ref(false)
const prodRef = ref<HTMLElement>()
const catOpen = ref(false)
const catRef = ref<HTMLElement>()

const filteredProducts = computed(() => {
  if (!form.productName || form.productName.length < 2) return []
  const q = form.productName.toLowerCase()
  return products.value
    .filter(p => p.title?.toLowerCase().includes(q) || p.productCode?.toLowerCase().includes(q))
    .slice(0, 8)
})

const filteredCategories = computed(() => {
  const q = form.category.toLowerCase()
  return q
    ? categories.value.filter(c => c.toLowerCase().includes(q))
    : categories.value
})

const selectProduct = (p: any) => {
  form.productName = p.title
  form.productCode = p.productCode || ''
  form.productId = String(p.id)
  if (p.category) form.category = p.category
  prodOpen.value = false
}

const selectCategory = (c: string) => {
  form.category = c
  catOpen.value = false
}

const quickCategories = [
  'Yağ Filtresi', 'Hava Filtresi', 'Yakıt Filtresi', 'Polen Filtresi',
  'Hidrolik Filtre', 'Yakıt Ön Filtresi', 'Transmisyon Filtresi'
]

const priorities = [
  { value: 'low',    label: 'Düşük',  icon: 'bi-arrow-down',         color: '#64748b', bg: '#f1f5f9' },
  { value: 'normal', label: 'Normal', icon: 'bi-dash',                color: '#475569', bg: '#e2e8f0' },
  { value: 'high',   label: 'Yüksek', icon: 'bi-arrow-up',           color: '#d97706', bg: '#fffbeb' },
  { value: 'urgent', label: 'Acil',   icon: 'bi-exclamation-triangle', color: '#ef4444', bg: '#fef2f2' },
]

const selectedUserName = computed(() => {
  const u = users.value.find(u => String(u.id) === form.assignedTo)
  return u?.name || ''
})

const productionUsers = computed(() =>
  users.value.filter(u => u.role === 'production' || u.role === 'admin')
)
const assignedToOptions = computed(() => [
  { value: '', label: '— Seçiniz —' },
  ...productionUsers.value.map(u => ({ value: String(u.id), label: u.name }))
])

const load = async () => {
  const [p, u] = await Promise.all([
    authFetch('/products'),
    authFetch('/users'),
  ])
  products.value = p as any[]
  users.value = u as any[]
  categories.value = [...new Set((p as any[]).map((x: any) => x.category).filter(Boolean))].sort() as string[]
}

const save = async () => {
  if (!form.productName) { toast.warning('Ürün adı zorunludur'); return }
  if (!form.quantity || form.quantity < 1) { toast.warning('Adet en az 1 olmalıdır'); return }
  saving.value = true
  try {
    const user = users.value.find(u => String(u.id) === form.assignedTo)
    if (user) form.assignedName = user.name
    await authFetch('/production', { method: 'POST', body: { ...form } })
    toast.success('İş emri oluşturuldu')
    router.push('/admin/uretim')
  } catch {
    toast.danger('Hata', 'İş emri oluşturulamadı')
  } finally {
    saving.value = false
  }
}

const handleOutside = (e: MouseEvent) => {
  if (prodRef.value && !prodRef.value.contains(e.target as Node)) prodOpen.value = false
  if (catRef.value && !catRef.value.contains(e.target as Node)) catOpen.value = false
}
onMounted(() => document.addEventListener('mousedown', handleOutside))
onUnmounted(() => document.removeEventListener('mousedown', handleOutside))

await load()
</script>

<template>
  <div class="olustur-page">

    <!-- Page Header -->
    <div class="olustur-header">
      <NuxtLink to="/admin/uretim" class="back-btn">
        <i class="bi bi-arrow-left"></i>
      </NuxtLink>
      <div style="flex:1">
        <h2 class="olustur-title">Yeni İş Emri Oluştur</h2>
        <div class="olustur-breadcrumb">
          <NuxtLink to="/admin/uretim">Üretim Yönetimi</NuxtLink>
          <i class="bi bi-chevron-right"></i>
          <span>Yeni İş Emri</span>
        </div>
      </div>
      <!-- Özet Satırı -->
      <div v-if="form.productName" class="header-summary">
        <span class="hs-item">
          <i class="bi bi-box-seam"></i> {{ form.productName }}
        </span>
        <span v-if="form.category" class="hs-badge">{{ form.category }}</span>
        <span class="hs-qty">× {{ form.quantity }}</span>
        <span
          class="hs-priority"
          :style="{ background: priorities.find(p=>p.value===form.priority)?.bg, color: priorities.find(p=>p.value===form.priority)?.color }"
        >
          {{ priorities.find(p => p.value === form.priority)?.label }}
        </span>
      </div>
    </div>

    <!-- Tab Bar -->
    <div class="tab-bar">
      <button class="tab-btn" :class="{ active: activeTab === 'urun' }" @click="activeTab = 'urun'">
        <i class="bi bi-box-seam"></i> Ürün Bilgileri
      </button>
      <button class="tab-btn" :class="{ active: activeTab === 'detay' }" @click="activeTab = 'detay'">
        <i class="bi bi-sliders"></i> Üretim Detayları
      </button>
      <button class="tab-btn" :class="{ active: activeTab === 'notlar' }" @click="activeTab = 'notlar'">
        <i class="bi bi-chat-text"></i> Notlar
      </button>
    </div>

    <div class="tab-card">

      <!-- Tab 1: Ürün Bilgileri -->
      <div v-show="activeTab === 'urun'" class="tab-pane">
        <div class="row g-4">
          <div class="col-12">
            <label class="admin-form-label">Ürün Adı <span class="req">*</span></label>
            <div class="ocomp" ref="prodRef">
              <div class="ocomp-wrap">
                <i class="bi bi-search ocomp-icon"></i>
                <input
                  v-model="form.productName"
                  class="admin-input ocomp-input"
                  placeholder="Ürün adı yazın veya katalogdan seçin..."
                  autocomplete="off"
                  @focus="prodOpen = true"
                  @input="prodOpen = true"
                />
                <button v-if="form.productName" class="ocomp-clear" @click="form.productName = ''; form.productCode = ''; form.productId = ''">
                  <i class="bi bi-x"></i>
                </button>
              </div>
              <div v-if="prodOpen && filteredProducts.length" class="ocomp-dropdown">
                <div class="ocomp-dropdown-hint">Katalog sonuçları</div>
                <div
                  v-for="p in filteredProducts"
                  :key="p.id"
                  class="ocomp-item"
                  @mousedown.prevent="selectProduct(p)"
                >
                  <div class="ocomp-item-icon"><i class="bi bi-box"></i></div>
                  <div>
                    <div class="ocomp-item-title">{{ p.title }}</div>
                    <div class="ocomp-item-meta">
                      <span v-if="p.productCode"><i class="bi bi-upc"></i> {{ p.productCode }}</span>
                      <span v-if="p.category"><i class="bi bi-tag"></i> {{ p.category }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-7">
            <label class="admin-form-label">Kategori</label>
            <div class="ocomp" ref="catRef">
              <input
                v-model="form.category"
                class="admin-input"
                placeholder="Kategori seçin veya yazın..."
                autocomplete="off"
                @focus="catOpen = true"
                @input="catOpen = true"
              />
              <div v-if="catOpen && filteredCategories.length" class="ocomp-dropdown">
                <div class="ocomp-dropdown-hint">Mevcut kategoriler</div>
                <div
                  v-for="c in filteredCategories.slice(0, 10)"
                  :key="c"
                  class="ocomp-item"
                  @mousedown.prevent="selectCategory(c)"
                >
                  <div class="ocomp-item-icon"><i class="bi bi-tag"></i></div>
                  <div class="ocomp-item-title">{{ c }}</div>
                </div>
              </div>
            </div>
            <div class="cat-chips">
              <button
                v-for="c in quickCategories"
                :key="c"
                class="cat-chip"
                :class="{ active: form.category === c }"
                @click="form.category = form.category === c ? '' : c"
              >{{ c }}</button>
            </div>
          </div>

          <div class="col-md-5">
            <label class="admin-form-label">OEM / Ürün Kodu</label>
            <input v-model="form.productCode" class="admin-input" placeholder="AF-1234, LF-4897..." />
            <div style="font-size:0.74rem;color:#94a3b8;margin-top:6px;display:flex;align-items:center;gap:4px">
              <i class="bi bi-info-circle"></i>
              Katalogdan seçim yapıldığında otomatik dolar.
            </div>
          </div>
        </div>

        <div class="tab-nav">
          <div></div>
          <button class="tab-btn-next" @click="activeTab = 'detay'">
            Üretim Detayları <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- Tab 2: Üretim Detayları -->
      <div v-show="activeTab === 'detay'" class="tab-pane">
        <div class="row g-4">
          <div class="col-md-3">
            <label class="admin-form-label">Üretim Adedi <span class="req">*</span></label>
            <div class="qty-stepper">
              <button class="qty-btn" :disabled="form.quantity <= 1" @click="form.quantity--">
                <i class="bi bi-dash"></i>
              </button>
              <input v-model.number="form.quantity" class="qty-input" type="number" min="1" />
              <button class="qty-btn" @click="form.quantity++">
                <i class="bi bi-plus"></i>
              </button>
            </div>
          </div>

          <div class="col-md-9">
            <label class="admin-form-label">Öncelik</label>
            <div class="priority-group">
              <button
                v-for="p in priorities"
                :key="p.value"
                class="priority-btn"
                :class="{ active: form.priority === p.value }"
                :style="form.priority === p.value ? `background:${p.bg};border-color:${p.color};color:${p.color}` : ''"
                @click="form.priority = p.value"
              >
                <i :class="`bi ${p.icon}`"></i> {{ p.label }}
              </button>
            </div>
          </div>

          <div class="col-md-6">
            <label class="admin-form-label">Atanan Kişi</label>
            <AdminSelect v-model="form.assignedTo" :options="assignedToOptions" />
          </div>

          <div class="col-md-6">
            <label class="admin-form-label">Termin Tarihi</label>
            <AdminDatepicker v-model="form.dueDate" placeholder="Termin tarihi seçin" />
          </div>
        </div>

        <div class="tab-nav">
          <button class="tab-btn-prev" @click="activeTab = 'urun'">
            <i class="bi bi-arrow-left"></i> Ürün Bilgileri
          </button>
          <button class="tab-btn-next" @click="activeTab = 'notlar'">
            Notlar <i class="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- Tab 3: Notlar -->
      <div v-show="activeTab === 'notlar'" class="tab-pane">
        <div style="max-width:720px">
          <label class="admin-form-label">Üretim Notları</label>
          <textarea
            v-model="form.notes"
            class="admin-textarea"
            rows="6"
            placeholder="Özel talimatlar, dikkat edilmesi gerekenler, kalite kriterleri..."
          ></textarea>
          <div style="font-size:0.77rem;color:#94a3b8;margin-top:6px;display:flex;align-items:center;gap:4px">
            <i class="bi bi-info-circle"></i>
            Bu notlar üretimci tarafından görülebilir.
          </div>
        </div>

        <div class="tab-nav">
          <button class="tab-btn-prev" @click="activeTab = 'detay'">
            <i class="bi bi-arrow-left"></i> Üretim Detayları
          </button>
          <div></div>
        </div>
      </div>

    </div>

    <!-- Fixed Save Bar -->
    <div class="save-bar">
      <div style="font-size:0.8rem;color:#94a3b8;display:flex;align-items:center;gap:6px">
        <template v-if="form.productName">
          <i class="bi bi-box-seam" style="color:#3b82f6"></i>
          <strong style="color:#374151">{{ form.productName }}</strong>
          <span>· {{ form.quantity }} adet ·</span>
          <span
            style="font-size:0.75rem;font-weight:700;padding:1px 8px;border-radius:20px"
            :style="{ background: priorities.find(p=>p.value===form.priority)?.bg, color: priorities.find(p=>p.value===form.priority)?.color }"
          >{{ priorities.find(p => p.value === form.priority)?.label }}</span>
        </template>
        <template v-else>
          <i class="bi bi-exclamation-circle" style="color:#f59e0b"></i>
          Ürün adı girilmedi
        </template>
      </div>
      <div style="display:flex;gap:8px">
        <NuxtLink to="/admin/uretim" class="btn-admin btn-admin-outline">
          <i class="bi bi-x"></i> İptal
        </NuxtLink>
        <button
          class="btn-save"
          :disabled="saving || !form.productName || form.quantity < 1"
          @click="save"
        >
          <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
          <template v-else><i class="bi bi-check-lg"></i> İş Emri Oluştur</template>
        </button>
      </div>
    </div>

  </div>
</template>
<style scoped>
/* Page */
.olustur-page {
  padding-bottom: 80px;
}

/* Header */
.olustur-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}
.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #fff;
  border: 1.5px solid #e2e8f0;
  color: #64748b;
  text-decoration: none;
  font-size: 1rem;
  transition: all 0.15s;
  flex-shrink: 0;
}
.back-btn:hover { border-color: #94a3b8; color: #1e293b; background: #f8fafc; }
.olustur-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0;
  line-height: 1.2;
}
.olustur-breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: #94a3b8;
  margin-top: 3px;
}
.olustur-breadcrumb a { color: #64748b; text-decoration: none; }
.olustur-breadcrumb a:hover { color: #c1121f; }
.olustur-breadcrumb i { font-size: 0.65rem; }

/* Header Summary */
.header-summary {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 0.8rem;
  flex-shrink: 0;
  flex-wrap: wrap;
}
.hs-item { font-weight: 600; color: #1e293b; display: flex; align-items: center; gap: 5px; }
.hs-badge { background: #f1f5f9; color: #64748b; padding: 2px 8px; border-radius: 6px; font-size: 0.74rem; }
.hs-qty { color: #64748b; font-weight: 600; }
.hs-priority { font-size: 0.73rem; font-weight: 700; padding: 2px 9px; border-radius: 20px; }

/* Tab Bar */
.tab-bar {
  display: flex;
  gap: 4px;
  margin-bottom: 0;
  border-bottom: none;
}
.tab-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 22px;
  font-size: 0.84rem;
  font-weight: 600;
  color: #64748b;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-bottom: none;
  border-radius: 10px 10px 0 0;
  cursor: pointer;
  transition: all .15s;
  position: relative;
  margin-bottom: -1px;
}
.tab-btn:hover { color: #374151; background: #f1f5f9; }
.tab-btn.active {
  color: #c1121f;
  background: #fff;
  border-color: #e2e8f0;
  border-bottom-color: #fff;
  z-index: 1;
}

/* Tab Card */
.tab-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 0 14px 14px 14px;
  padding: 2rem;
  position: relative;
  z-index: 0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

/* Tab Pane */
.tab-pane { display: flex; flex-direction: column; }

/* Tab Navigation */
.tab-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #f1f5f9;
}
.tab-btn-next {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 20px;
  background: #c1121f;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background .15s;
}
.tab-btn-next:hover { background: #a00e18; }
.tab-btn-prev {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 18px;
  background: #f8fafc;
  color: #475569;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all .15s;
}
.tab-btn-prev:hover { border-color: #94a3b8; color: #1e293b; }

/* Save Bar */
.save-bar {
  position: fixed;
  bottom: 0;
  right: 0;
  left: 260px;
  background: #fff;
  border-top: 1px solid #e2e8f0;
  padding: 12px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
  box-shadow: 0 -4px 20px rgba(0,0,0,0.07);
}
.btn-save {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 22px;
  background: #16a34a;
  color: #fff;
  border: none;
  border-radius: 9px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: background .15s;
}
.btn-save:hover:not(:disabled) { background: #15803d; }
.btn-save:disabled { opacity: .5; cursor: not-allowed; }

/* --- Autocomplete --- */
.ocomp { position: relative; }
.ocomp-wrap { position: relative; }
.ocomp-icon {
  position: absolute; left: 10px; top: 50%; transform: translateY(-50%);
  color: #94a3b8; font-size: 0.8rem; pointer-events: none; z-index: 1;
}
.ocomp-input { padding-left: 32px !important; padding-right: 32px !important; }
.ocomp-clear {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  background: none; border: none; color: #94a3b8; cursor: pointer;
  padding: 2px 4px; font-size: 0.9rem; line-height: 1; border-radius: 4px;
}
.ocomp-clear:hover { color: #475569; background: #f1f5f9; }
.ocomp-dropdown {
  position: absolute; top: calc(100% + 4px); left: 0; right: 0;
  background: #fff; border: 1.5px solid #e2e8f0; border-radius: 12px;
  box-shadow: 0 10px 32px rgba(0,0,0,0.12); z-index: 9999;
  max-height: 280px; overflow-y: auto;
}
.ocomp-dropdown-hint {
  padding: 8px 14px 4px; font-size: 0.7rem; text-transform: uppercase;
  letter-spacing: 0.06em; color: #94a3b8; font-weight: 600;
}
.ocomp-item {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 9px 14px; cursor: pointer; border-bottom: 1px solid #f8fafc; transition: background 0.1s;
}
.ocomp-item:last-child { border-bottom: none; }
.ocomp-item:hover { background: #f8fafc; }
.ocomp-item-icon {
  width: 28px; height: 28px; border-radius: 7px; background: #f1f5f9;
  display: flex; align-items: center; justify-content: center;
  color: #64748b; font-size: 0.8rem; flex-shrink: 0; margin-top: 1px;
}
.ocomp-item-title { font-weight: 600; font-size: 0.85rem; color: #1e293b; }
.ocomp-item-meta { display: flex; gap: 10px; margin-top: 2px; font-size: 0.73rem; color: #94a3b8; }
.ocomp-item-meta i { margin-right: 2px; }

/* Category Chips */
.cat-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
.cat-chip {
  font-size: 0.75rem; padding: 3px 10px; border-radius: 20px;
  border: 1.5px solid #e2e8f0; background: #fff; color: #64748b;
  cursor: pointer; transition: all 0.12s; font-weight: 500;
}
.cat-chip:hover { border-color: #c1121f; color: #c1121f; background: rgba(193,18,31,0.04); }
.cat-chip.active { border-color: #c1121f; background: #c1121f; color: #fff; }

/* Qty Stepper */
.qty-stepper {
  display: flex; align-items: center; border: 1.5px solid #e2e8f0;
  border-radius: 10px; overflow: hidden; background: #fff;
}
.qty-btn {
  width: 42px; height: 42px; background: #f8fafc; border: none; color: #64748b;
  font-size: 1rem; cursor: pointer; transition: background 0.12s;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.qty-btn:hover:not(:disabled) { background: #e2e8f0; color: #1e293b; }
.qty-btn:disabled { opacity: 0.4; cursor: default; }
.qty-input {
  flex: 1; text-align: center; border: none; outline: none;
  font-size: 1.1rem; font-weight: 700; color: #1e293b; background: transparent;
  appearance: textfield; -moz-appearance: textfield;
}
.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button { -webkit-appearance: none; }

/* Priority */
.priority-group { display: flex; gap: 8px; flex-wrap: wrap; }
.priority-btn {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 8px 18px; border-radius: 9px; border: 1.5px solid #e2e8f0;
  background: #fff; color: #64748b; font-size: 0.82rem; font-weight: 600;
  cursor: pointer; transition: all 0.15s;
}
.priority-btn:hover { border-color: #94a3b8; }

.req { color: #ef4444; }
</style>
