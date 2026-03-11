<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const router = useRouter()
const { authFetch } = useAdminAuth()
const toast = useToast()
const { confirm } = useConfirm()

const id = computed(() => route.params.id as string)
const customer = ref<any>(null)
const orders = ref<any[]>([])
const ledger = ref<any[]>([])
const loading = ref(true)
const activeTab = ref<'orders' | 'ledger' | 'payment'>('orders')

const orderForm = reactive({
  productName: '', productCode: '', category: '',
  quantity: 1, unitPrice: 0, discount: 0, tax: 18, dueDate: '', notes: '',
  productionOrderId: '',
  currency: 'TRY', exchangeRate: 1,
})
const showOrderForm = ref(false)
const orderSaving = ref(false)

const paymentForm = reactive({
  amount: 0, direction: 'tahsilat', paymentType: 'havale',
  paymentDate: '', referenceNo: '', notes: '',
})
const paymentSaving = ref(false)

const productionOrders = ref<any[]>([])

const grandTotal = computed(() => {
  const base = orderForm.unitPrice * orderForm.quantity - orderForm.discount
  return base * (1 + orderForm.tax / 100)
})
const grandTotalTRY = computed(() => {
  return Math.round(grandTotal.value * orderForm.exchangeRate * 100) / 100
})
const currencySymbol = computed(() => ({ TRY: '₺', USD: '$', EUR: '€' }[orderForm.currency] || orderForm.currency))
const balance = computed(() => (customer.value?.totalDebt || 0) - (customer.value?.totalPaid || 0))

const fmtCurrency = (n: number, currency = 'TRY') => {
  const symbols: Record<string, string> = { TRY: '₺', USD: '$', EUR: '€' }
  const sym = symbols[currency] || currency
  const val = (n ?? 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return currency === 'TRY' ? `${val} ${sym}` : `${sym} ${val}`
}
const fmt = (n: number) => fmtCurrency(n, 'TRY')

const fmtDate = (d: string) => {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' })
}

const orderStatusLabel: Record<string, string> = {
  beklemede: 'Beklemede', hazirlaniyor: 'Hazırlanıyor', kargoda: 'Kargoda',
  teslim_edildi: 'Teslim Edildi', iptal: 'İptal',
}
const orderStatusStyle: Record<string, string> = {
  beklemede: 'background:#fef9c3;color:#a16207',
  hazirlaniyor: 'background:#dbeafe;color:#1d4ed8',
  kargoda: 'background:#ede9fe;color:#7c3aed',
  teslim_edildi: 'background:#dcfce7;color:#15803d',
  iptal: 'background:#fee2e2;color:#c1121f',
}

const paymentTypeLabel: Record<string, string> = {
  nakit: 'Nakit', havale: 'Havale/EFT', kredi_karti: 'Kredi Kartı',
  cek: 'Çek', senet: 'Senet', diger: 'Diğer',
}

const load = async () => {
  loading.value = true
  try {
    const [c, o, l, po] = await Promise.all([
      authFetch(`/customers/${id.value}`),
      authFetch(`/customer-orders?customerId=${id.value}`),
      authFetch(`/payments/ledger/${id.value}`),
      authFetch('/production'),
    ])
    customer.value = c
    orders.value = o as any[]
    ledger.value = (l as any).ledger || []
    productionOrders.value = (po as any[]).map((p: any) => ({
      value: p.id, label: `${p.orderNo} — ${p.productName}`
    }))
  } finally { loading.value = false }
}

const saveOrder = async () => {
  if (!orderForm.productName) { toast.warning('Ürün adı zorunludur'); return }
  if (orderForm.unitPrice <= 0) { toast.warning('Birim fiyat giriniz'); return }
  orderSaving.value = true
  try {
    await authFetch('/customer-orders', {
      method: 'POST',
      body: {
        ...orderForm,
        customerId: id.value,
        customerName: customer.value.name,
        grandTotal: grandTotal.value,
        productionOrderId: orderForm.productionOrderId || undefined,
      },
    })
    toast.success('Sipariş eklendi')
    showOrderForm.value = false
    Object.assign(orderForm, { productName: '', productCode: '', category: '', quantity: 1, unitPrice: 0, discount: 0, tax: 18, dueDate: '', notes: '', productionOrderId: '', currency: 'TRY', exchangeRate: 1 })
    await load()
  } catch { toast.danger('Hata', 'Sipariş eklenemedi') }
  finally { orderSaving.value = false }
}

const cancelOrder = async (o: any) => {
  const ok = await confirm({ title: `"${o.orderNo}" iptal edilsin mi?`, type: 'danger', confirmText: 'Evet, iptal et' })
  if (!ok) return
  await authFetch(`/customer-orders/${o.id}`, { method: 'PUT', body: { status: 'iptal' } })
  toast.success('Sipariş iptal edildi')
  await load()
}

const updateOrderStatus = async (o: any, status: string) => {
  await authFetch(`/customer-orders/${o.id}`, { method: 'PUT', body: { status } })
  o.status = status
  toast.success('Durum güncellendi')
}

const deleteOrder = async (o: any) => {
  const ok = await confirm({ title: `"${o.orderNo}" silinsin mi?`, message: 'Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/customer-orders/${o.id}`, { method: 'DELETE' })
  toast.success('Sipariş silindi')
  await load()
}

const savePayment = async () => {
  if (!paymentForm.amount || paymentForm.amount <= 0) { toast.warning('Tutar giriniz'); return }
  if (!paymentForm.paymentDate) { toast.warning('Ödeme tarihi giriniz'); return }
  paymentSaving.value = true
  try {
    await authFetch('/payments', {
      method: 'POST',
      body: { ...paymentForm, customerId: id.value, customerName: customer.value.name },
    })
    toast.success(paymentForm.direction === 'tahsilat' ? 'Tahsilat kaydedildi' : 'İade kaydedildi')
    Object.assign(paymentForm, { amount: 0, direction: 'tahsilat', paymentType: 'havale', paymentDate: '', referenceNo: '', notes: '' })
    activeTab.value = 'ledger'
    await load()
  } catch { toast.danger('Hata', 'Ödeme kaydedilemedi') }
  finally { paymentSaving.value = false }
}

const deletePayment = async (p: any) => {
  if (!p.id) return
  const ok = await confirm({ title: 'Bu ödeme hareketi silinsin mi?', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/payments/${p.id}`, { method: 'DELETE' })
  toast.success('Ödeme hareketi silindi')
  await load()
}

await load()
</script>

<template>
  <div>
    <div v-if="loading" style="display:flex;justify-content:center;padding:4rem">
      <span class="admin-spinner" style="width:32px;height:32px"></span>
    </div>

    <template v-else-if="customer">
      <!-- Header -->
      <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1.25rem;gap:12px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:12px">
          <button class="btn-admin-icon" style="color:#64748b" @click="router.back()">
            <i class="bi bi-arrow-left" style="font-size:1.1rem"></i>
          </button>
          <div>
            <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:#1e293b">{{ customer.name }}</h3>
            <p style="font-size:0.78rem;color:#94a3b8;margin:0.2rem 0 0">
              {{ customer.company || 'Bireysel Müşteri' }}
              <template v-if="customer.city"> · {{ customer.city }}</template>
            </p>
          </div>
        </div>
        <span
          style="font-size:0.75rem;font-weight:600;padding:4px 14px;border-radius:20px;align-self:center"
          :style="customer.isActive ? 'background:#f0fdf4;color:#16a34a' : 'background:#f1f5f9;color:#94a3b8'"
        >
          {{ customer.isActive ? 'Aktif' : 'Pasif' }}
        </span>
      </div>

      <!-- Cari Özet + Müşteri Bilgileri -->
      <div class="row g-3" style="margin-bottom:1.25rem">
        <!-- Cari Özet -->
        <div class="col-md-8">
          <div class="row g-3">
            <div class="col-4">
              <div class="admin-card" style="padding:.875rem 1rem;border-bottom:3px solid #ef4444">
                <div style="font-size:0.68rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Toplam Borç</div>
                <div style="font-size:1.25rem;font-weight:800;color:#ef4444">{{ fmt(customer.totalDebt || 0) }}</div>
              </div>
            </div>
            <div class="col-4">
              <div class="admin-card" style="padding:.875rem 1rem;border-bottom:3px solid #10b981">
                <div style="font-size:0.68rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Tahsilat</div>
                <div style="font-size:1.25rem;font-weight:800;color:#10b981">{{ fmt(customer.totalPaid || 0) }}</div>
              </div>
            </div>
            <div class="col-4">
              <div class="admin-card" style="padding:.875rem 1rem" :style="balance > 0 ? 'border-bottom:3px solid #f59e0b' : balance < 0 ? 'border-bottom:3px solid #3b82f6' : ''">
                <div style="font-size:0.68rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Bakiye</div>
                <div
                  style="font-size:1.25rem;font-weight:800"
                  :style="balance > 0 ? 'color:#f59e0b' : balance < 0 ? 'color:#3b82f6' : 'color:#64748b'"
                >
                  {{ fmt(balance) }}
                </div>
                <div style="font-size:0.65rem;color:#94a3b8">
                  {{ balance > 0 ? 'Alacak var' : balance < 0 ? 'Fazla ödedi' : 'Eşit' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Müşteri Bilgileri -->
        <div class="col-md-4">
          <div class="admin-card" style="padding:.875rem 1rem;height:100%">
            <div style="font-size:0.72rem;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">İletişim</div>
            <div v-if="customer.phone" style="display:flex;align-items:center;gap:6px;font-size:0.82rem;color:#475569;margin-bottom:4px">
              <i class="bi bi-telephone" style="color:#94a3b8;font-size:.75rem"></i> {{ customer.phone }}
            </div>
            <div v-if="customer.email" style="display:flex;align-items:center;gap:6px;font-size:0.82rem;color:#475569;margin-bottom:4px">
              <i class="bi bi-envelope" style="color:#94a3b8;font-size:.75rem"></i> {{ customer.email }}
            </div>
            <div v-if="customer.taxNumber" style="display:flex;align-items:center;gap:6px;font-size:0.82rem;color:#475569">
              <i class="bi bi-building" style="color:#94a3b8;font-size:.75rem"></i> {{ customer.taxNumber }}
              <span v-if="customer.taxOffice" style="color:#94a3b8">/ {{ customer.taxOffice }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="admin-card">
        <div class="mu-tabs">
          <button
            v-for="t in [{ key: 'orders', icon: 'bi-cart3', label: 'Siparişler', count: orders.length }, { key: 'ledger', icon: 'bi-list-columns', label: 'Cari Hareketler', count: ledger.length }, { key: 'payment', icon: 'bi-cash-coin', label: 'Ödeme Ekle' }]"
            :key="t.key"
            class="mu-tab"
            :class="{ active: activeTab === t.key }"
            @click="activeTab = t.key as any"
          >
            <i :class="`bi ${t.icon}`"></i>
            {{ t.label }}
            <span v-if="t.count !== undefined" style="font-size:0.7rem;padding:1px 7px;border-radius:10px;background:#e2e8f0;color:#64748b;margin-left:4px">{{ t.count }}</span>
          </button>
        </div>

        <!-- Siparişler Tab -->
        <div v-if="activeTab === 'orders'" style="padding:1.25rem">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
            <div style="font-size:0.85rem;font-weight:600;color:#374151">Sipariş Listesi</div>
            <button class="btn-admin btn-admin-primary" style="font-size:0.8rem;padding:6px 14px" @click="showOrderForm = !showOrderForm">
              <i class="bi bi-plus-lg"></i> Yeni Sipariş
            </button>
          </div>

          <!-- Sipariş Formu -->
          <div v-if="showOrderForm" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:1.25rem;margin-bottom:1.25rem">
            <div style="font-size:0.82rem;font-weight:600;color:#374151;margin-bottom:1rem">Yeni Sipariş</div>
            <div class="row g-3">
              <div class="col-md-6">
                <label class="admin-form-label">Ürün Adı <span style="color:#ef4444">*</span></label>
                <input v-model="orderForm.productName" class="admin-input" placeholder="Ürün adı..." />
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">Ürün Kodu</label>
                <input v-model="orderForm.productCode" class="admin-input" placeholder="OEM / Raf kodu" />
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">Kategori</label>
                <input v-model="orderForm.category" class="admin-input" placeholder="Yağ Filtresi..." />
              </div>
              <div class="col-md-2">
                <label class="admin-form-label">Adet</label>
                <input v-model.number="orderForm.quantity" class="admin-input" type="number" min="1" />
              </div>
              <div class="col-md-2">
                <label class="admin-form-label">Para Birimi</label>
                <div style="display:flex;gap:4px">
                  <button
                    v-for="cur in ['TRY','USD','EUR']"
                    :key="cur"
                    style="flex:1;padding:6px 4px;border-radius:7px;border:2px solid;cursor:pointer;font-size:0.8rem;font-weight:700;transition:all .12s"
                    :style="orderForm.currency === cur ? 'border-color:#c1121f;background:#fff1f2;color:#c1121f' : 'border-color:#e2e8f0;background:#f8fafc;color:#94a3b8'"
                    @click="orderForm.currency = cur; orderForm.exchangeRate = cur === 'TRY' ? 1 : orderForm.exchangeRate"
                  >
                    {{ cur === 'TRY' ? '₺' : cur === 'USD' ? '$' : '€' }}
                  </button>
                </div>
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">Birim Fiyat ({{ orderForm.currency }})</label>
                <input v-model.number="orderForm.unitPrice" class="admin-input" type="number" step="0.01" min="0" placeholder="0.00" />
              </div>
              <div class="col-md-2" v-if="orderForm.currency !== 'TRY'">
                <label class="admin-form-label">Kur (1 {{ orderForm.currency }} = ? TL)</label>
                <input v-model.number="orderForm.exchangeRate" class="admin-input" type="number" step="0.01" min="0" placeholder="38.50" />
              </div>
              <div :class="orderForm.currency !== 'TRY' ? 'col-md-2' : 'col-md-3'">
                <label class="admin-form-label">İndirim ({{ orderForm.currency }})</label>
                <input v-model.number="orderForm.discount" class="admin-input" type="number" min="0" placeholder="0" />
              </div>
              <div class="col-md-2">
                <label class="admin-form-label">KDV (%)</label>
                <AdminSelect v-model="orderForm.tax" :options="[{value:0,label:'%0'},{value:10,label:'%10'},{value:18,label:'%18'},{value:20,label:'%20'}]" />
              </div>
              <div class="col-md-3">
                <label class="admin-form-label">Termin Tarihi</label>
                <AdminDatepicker v-model="orderForm.dueDate" />
              </div>
              <div class="col-md-6">
                <label class="admin-form-label">Üretim Emriyle Bağla (opsiyonel)</label>
                <AdminSelect
                  v-model="orderForm.productionOrderId"
                  :options="[{value:'',label:'— Bağlantı kurma —'}, ...productionOrders]"
                />
              </div>
              <div class="col-md-6">
                <label class="admin-form-label">Not</label>
                <input v-model="orderForm.notes" class="admin-input" placeholder="Sipariş notu..." />
              </div>
              <div class="col-12">
                <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#fff;border:1px solid #e2e8f0;border-radius:8px">
                  <div>
                    <div style="font-size:0.82rem;color:#64748b">Toplam Tutar (KDV Dahil)</div>
                    <div v-if="orderForm.currency !== 'TRY'" style="font-size:0.74rem;color:#94a3b8">TL karşılığı: {{ fmtCurrency(grandTotalTRY) }}</div>
                  </div>
                  <div style="text-align:right">
                    <div style="font-size:1.2rem;font-weight:800;color:#1e293b">{{ fmtCurrency(grandTotal, orderForm.currency) }}</div>
                    <div v-if="orderForm.currency !== 'TRY'" style="font-size:0.78rem;color:#64748b;font-weight:600">= {{ fmtCurrency(grandTotalTRY) }}</div>
                  </div>
                </div>
              </div>
              <div class="col-12" style="display:flex;gap:8px;justify-content:flex-end">
                <button class="btn-admin btn-admin-outline" style="font-size:0.8rem;padding:6px 14px" @click="showOrderForm = false">İptal</button>
                <button class="btn-admin btn-admin-primary" style="font-size:0.8rem;padding:6px 14px" :disabled="orderSaving" @click="saveOrder">
                  <span v-if="orderSaving" class="admin-spinner" style="width:12px;height:12px"></span>
                  <template v-else><i class="bi bi-check-lg"></i> Siparişi Kaydet</template>
                </button>
              </div>
            </div>
          </div>

          <!-- Sipariş Tablosu -->
          <div v-if="!orders.length" style="text-align:center;padding:2.5rem;color:#94a3b8">
            <i class="bi bi-cart-x" style="font-size:2rem;display:block;margin-bottom:8px;opacity:.4"></i>
            Henüz sipariş yok
          </div>
          <table v-else class="admin-table">
            <thead>
              <tr>
                <th>Sipariş No</th>
                <th>Ürün</th>
                <th style="text-align:center">Adet</th>
                <th style="text-align:right">Toplam</th>
                <th>Termin</th>
                <th>Durum</th>
                <th style="text-align:right">İşlem</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="o in orders" :key="o.id">
                <td style="font-size:0.8rem;font-weight:600;color:#6366f1">{{ o.orderNo }}</td>
                <td>
                  <div style="font-weight:500;font-size:0.85rem;color:#1e293b">{{ o.productName }}</div>
                  <div v-if="o.category" style="font-size:0.73rem;color:#94a3b8">{{ o.category }}</div>
                </td>
                <td style="text-align:center;font-size:0.84rem">{{ o.quantity }}</td>
                <td style="text-align:right;font-size:0.84rem;font-weight:600;color:#1e293b">
                  <div>{{ fmtCurrency(o.grandTotal, o.currency) }}</div>
                  <div v-if="o.currency && o.currency !== 'TRY'" style="font-size:0.72rem;color:#94a3b8">= {{ fmtCurrency(o.grandTotalTRY || 0) }}</div>
                </td>
                <td style="font-size:0.8rem;color:#64748b">{{ fmtDate(o.dueDate) }}</td>
                <td>
                  <select
                    :value="o.status"
                    class="status-select"
                    :class="`status-${o.status}`"
                    @change="updateOrderStatus(o, ($event.target as HTMLSelectElement).value)"
                  >
                    <option value="beklemede">Beklemede</option>
                    <option value="hazirlaniyor">Hazırlanıyor</option>
                    <option value="kargoda">Kargoda</option>
                    <option value="teslim_edildi">Teslim Edildi</option>
                    <option value="iptal">İptal</option>
                  </select>
                </td>
                <td style="text-align:right">
                  <div style="display:flex;gap:4px;justify-content:flex-end">
                    <button
                      v-if="o.status !== 'iptal' && o.status !== 'teslim_edildi'"
                      class="btn-admin-icon" style="color:#f59e0b;font-size:0.78rem" title="İptal Et"
                      @click="cancelOrder(o)"
                    >
                      <i class="bi bi-slash-circle"></i>
                    </button>
                    <button class="btn-admin-icon danger" style="font-size:0.78rem" title="Sil" @click="deleteOrder(o)">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Cari Hareketler Tab -->
        <div v-if="activeTab === 'ledger'" style="padding:1.25rem">
          <div v-if="!ledger.length" style="text-align:center;padding:2.5rem;color:#94a3b8">
            <i class="bi bi-journal-x" style="font-size:2rem;display:block;margin-bottom:8px;opacity:.4"></i>
            Henüz hareket yok
            <div style="margin-top:12px">
              <button class="btn-admin btn-admin-primary" style="font-size:0.8rem;padding:6px 14px" @click="activeTab = 'payment'">
                <i class="bi bi-cash-coin"></i> Ödeme Ekle
              </button>
            </div>
          </div>
          <table v-else class="admin-table">
            <thead>
              <tr>
                <th>Tarih</th>
                <th>Açıklama</th>
                <th>Ödeme Tipi</th>
                <th style="text-align:right">Borç</th>
                <th style="text-align:right">Alacak</th>
                <th style="text-align:right">Bakiye</th>
                <th style="text-align:right">İşlem</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in ledger" :key="i">
                <td style="font-size:0.8rem;color:#64748b;white-space:nowrap">{{ fmtDate(row.paymentDate) }}</td>
                <td>
                  <div style="font-size:0.83rem;color:#1e293b">
                    {{ row.direction === 'tahsilat' ? 'Tahsilat' : 'İade' }}
                    <span v-if="row.orderNo" style="color:#94a3b8;font-size:0.75rem"> · {{ row.orderNo }}</span>
                  </div>
                  <div v-if="row.referenceNo" style="font-size:0.72rem;color:#94a3b8">Ref: {{ row.referenceNo }}</div>
                </td>
                <td style="font-size:0.8rem;color:#64748b">{{ paymentTypeLabel[row.paymentType] || row.paymentType }}</td>
                <td style="text-align:right;font-size:0.82rem;color:#ef4444">
                  {{ row.direction === 'iade' ? fmt(row.amount) : '—' }}
                </td>
                <td style="text-align:right;font-size:0.82rem;color:#10b981">
                  {{ row.direction === 'tahsilat' ? fmt(row.amount) : '—' }}
                </td>
                <td style="text-align:right">
                  <span
                    style="font-size:0.82rem;font-weight:700;padding:2px 8px;border-radius:6px"
                    :style="row.runningBalance > 0 ? 'color:#f59e0b;background:#fef9c3' : row.runningBalance < 0 ? 'color:#3b82f6;background:#eff6ff' : 'color:#64748b;background:#f1f5f9'"
                  >
                    {{ fmt(row.runningBalance || 0) }}
                  </span>
                </td>
                <td style="text-align:right">
                  <button class="btn-admin-icon danger" style="font-size:0.75rem" title="Sil" @click="deletePayment(row)">
                    <i class="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Ödeme Ekle Tab -->
        <div v-if="activeTab === 'payment'" style="padding:1.5rem">
          <div style="max-width:520px;margin:0 auto">
            <div style="font-size:0.85rem;font-weight:600;color:#374151;margin-bottom:1.25rem">Ödeme / Tahsilat Kaydı</div>
            <div class="row g-3">
              <!-- Yön Seçimi -->
              <div class="col-12">
                <label class="admin-form-label">İşlem Tipi</label>
                <div style="display:flex;gap:8px">
                  <button
                    v-for="dir in [{value:'tahsilat',label:'Tahsilat',icon:'bi-arrow-down-circle',color:'#10b981'},{value:'iade',label:'İade',icon:'bi-arrow-up-circle',color:'#ef4444'}]"
                    :key="dir.value"
                    style="flex:1;padding:10px 16px;border-radius:10px;border:2px solid;cursor:pointer;font-size:0.85rem;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .15s"
                    :style="paymentForm.direction === dir.value ? `border-color:${dir.color};background:${dir.color}15;color:${dir.color}` : 'border-color:#e2e8f0;background:#f8fafc;color:#94a3b8'"
                    @click="paymentForm.direction = dir.value"
                  >
                    <i :class="`bi ${dir.icon}`"></i> {{ dir.label }}
                  </button>
                </div>
              </div>
              <div class="col-md-7">
                <label class="admin-form-label">Tutar (₺) <span style="color:#ef4444">*</span></label>
                <input v-model.number="paymentForm.amount" class="admin-input" type="number" step="0.01" min="0" placeholder="0.00" style="font-size:1.1rem;font-weight:600" />
              </div>
              <div class="col-md-5">
                <label class="admin-form-label">Tarih <span style="color:#ef4444">*</span></label>
                <AdminDatepicker v-model="paymentForm.paymentDate" />
              </div>
              <div class="col-12">
                <label class="admin-form-label">Ödeme Yöntemi</label>
                <AdminSelect
                  v-model="paymentForm.paymentType"
                  :options="[{value:'nakit',label:'Nakit'},{value:'havale',label:'Havale/EFT'},{value:'kredi_karti',label:'Kredi Kartı'},{value:'cek',label:'Çek'},{value:'senet',label:'Senet'},{value:'diger',label:'Diğer'}]"
                />
              </div>
              <div class="col-12">
                <label class="admin-form-label">Referans / Dekont No</label>
                <input v-model="paymentForm.referenceNo" class="admin-input" placeholder="Banka dekont numarası vb." />
              </div>
              <div class="col-12">
                <label class="admin-form-label">Not</label>
                <textarea v-model="paymentForm.notes" class="admin-textarea" rows="2" placeholder="Açıklama..."></textarea>
              </div>
              <div class="col-12">
                <button class="btn-admin btn-admin-primary" style="width:100%" :disabled="paymentSaving" @click="savePayment">
                  <span v-if="paymentSaving" class="admin-spinner" style="width:14px;height:14px"></span>
                  <template v-else>
                    <i class="bi bi-check-lg"></i>
                    {{ paymentForm.direction === 'tahsilat' ? 'Tahsilatı Kaydet' : 'İadeyi Kaydet' }}
                  </template>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div v-else style="text-align:center;padding:4rem;color:#94a3b8">
      <i class="bi bi-person-x" style="font-size:2.5rem;display:block;margin-bottom:10px;opacity:.4"></i>
      Müşteri bulunamadı
    </div>
  </div>
</template>

<style scoped>
.mu-tabs {
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #f1f5f9;
  padding: 0.75rem 1.25rem 0;
}
.mu-tab {
  background: none;
  border: none;
  padding: 8px 16px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #94a3b8;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  border-radius: 8px 8px 0 0;
  transition: all .15s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.mu-tab:hover { color: #475569; background: #f8fafc; }
.mu-tab.active { color: #c1121f; border-bottom-color: #c1121f; background: none; }

.status-select {
  appearance: none;
  -webkit-appearance: none;
  border: 1.5px solid #e2e8f0;
  border-radius: 20px;
  padding: 2px 24px 2px 10px;
  font-size: 0.73rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%2394a3b8'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  transition: border-color .15s;
}
.status-select:hover, .status-select:focus { border-color: #94a3b8; }
.status-beklemede    { background:#fef9c3; color:#a16207; border-color:#fde68a; }
.status-hazirlaniyor { background:#dbeafe; color:#1d4ed8; border-color:#bfdbfe; }
.status-kargoda      { background:#ede9fe; color:#7c3aed; border-color:#ddd6fe; }
.status-teslim_edildi{ background:#dcfce7; color:#15803d; border-color:#bbf7d0; }
.status-iptal        { background:#fee2e2; color:#c1121f; border-color:#fecaca; }
</style>
