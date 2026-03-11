<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const { authFetch } = useAdminAuth()
const { confirm } = useConfirm()
const toast = useToast()
const users = ref<any[]>([])
const loading = ref(true)
const saving = ref(false)
const showForm = ref(false)

const form = reactive({ name: '', email: '', password: '', role: 'production' })

const roleLabels: Record<string, { label: string; color: string }> = {
  admin: { label: 'Yönetici', color: '#6366f1' },
  production: { label: 'Üretim', color: '#f59e0b' },
}

const load = async () => {
  loading.value = true
  try { users.value = await authFetch('/users') } finally { loading.value = false }
}

const save = async () => {
  if (!form.name || !form.email || !form.password) return
  saving.value = true
  try {
    await authFetch('/users', { method: 'POST', body: { ...form } })
    Object.assign(form, { name: '', email: '', password: '', role: 'production' })
    showForm.value = false
    toast.success('Kullanıcı oluşturuldu')
    await load()
  } finally { saving.value = false }
}

const toggleActive = async (user: any) => {
  await authFetch(`/users/${user.id}`, { method: 'PUT', body: { isActive: !user.isActive } })
  await load()
}

const removeUser = async (user: any) => {
  const ok = await confirm({ title: `"${user.name}" kullanıcısını sil?`, message: 'Bu işlem geri alınamaz.', type: 'danger', confirmText: 'Evet, sil' })
  if (!ok) return
  await authFetch(`/users/${user.id}`, { method: 'DELETE' })
  toast.success('Kullanıcı silindi')
  await load()
}

await load()
</script>

<template>
  <div>
    <div class="admin-table-header" style="margin-bottom:1.5rem">
      <div>
        <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:#1e293b">Kullanıcı Yönetimi</h3>
        <p style="font-size:0.8rem;color:#94a3b8;margin:0.25rem 0 0">Sistem kullanıcıları ve yetki rolleri</p>
      </div>
      <button class="btn-admin btn-admin-primary" @click="showForm = !showForm">
        <i class="bi bi-person-plus-fill"></i> Yeni Kullanıcı
      </button>
    </div>

    <div v-if="showForm" class="admin-card" style="padding:1.25rem;margin-bottom:1.5rem">
      <h6 style="font-weight:700;margin-bottom:1rem;font-size:0.9rem">Yeni Kullanıcı Ekle</h6>
      <div class="row g-3">
        <div class="col-md-3">
          <label class="admin-form-label">Ad Soyad *</label>
          <input v-model="form.name" class="admin-input" placeholder="Ahmet Yılmaz" />
        </div>
        <div class="col-md-3">
          <label class="admin-form-label">E-posta *</label>
          <input v-model="form.email" class="admin-input" type="email" placeholder="ahmet@ramscar.com" />
        </div>
        <div class="col-md-3">
          <label class="admin-form-label">Şifre *</label>
          <input v-model="form.password" class="admin-input" type="password" placeholder="Şifre" />
        </div>
        <div class="col-md-2">
          <label class="admin-form-label">Rol</label>
          <AdminSelect v-model="form.role" :options="[{value:'admin',label:'Yönetici'},{value:'production',label:'Üretim'}]" />
        </div>
        <div class="col-md-1" style="display:flex;align-items:flex-end">
          <button class="btn-admin btn-admin-primary w-100" :disabled="saving" @click="save">
            <span v-if="saving" class="admin-spinner" style="width:14px;height:14px"></span>
            <i v-else class="bi bi-check-lg"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="admin-card">
      <div v-if="loading" style="padding:2rem;text-align:center;color:#94a3b8">
        <span class="admin-spinner" style="width:24px;height:24px"></span>
      </div>
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>Kullanıcı</th>
            <th>E-posta</th>
            <th>Rol</th>
            <th>Durum</th>
            <th>Kayıt Tarihi</th>
            <th style="text-align:right">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:34px;height:34px;border-radius:50%;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;color:#475569;flex-shrink:0">
                  {{ user.name?.charAt(0)?.toUpperCase() }}
                </div>
                <span style="font-weight:600;font-size:0.88rem">{{ user.name }}</span>
              </div>
            </td>
            <td style="font-size:0.85rem;color:#64748b">{{ user.email }}</td>
            <td>
              <span
                style="display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:600"
                :style="{ background: (roleLabels[user.role]?.color || '#94a3b8') + '18', color: roleLabels[user.role]?.color || '#94a3b8' }"
              >
                <i :class="user.role === 'admin' ? 'bi bi-shield-fill' : 'bi bi-tools'"></i>
                {{ roleLabels[user.role]?.label || user.role }}
              </span>
            </td>
            <td>
              <span
                style="display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:600;cursor:pointer"
                :style="user.isActive ? 'background:#f0fdf4;color:#16a34a' : 'background:#fef2f2;color:#dc2626'"
                @click="toggleActive(user)"
              >
                <i :class="user.isActive ? 'bi bi-circle-fill' : 'bi bi-circle'" style="font-size:6px"></i>
                {{ user.isActive ? 'Aktif' : 'Pasif' }}
              </span>
            </td>
            <td style="font-size:0.82rem;color:#94a3b8">{{ new Date(user.createdAt).toLocaleDateString('tr-TR') }}</td>
            <td style="text-align:right">
              <button class="btn-admin-icon danger" @click="removeUser(user)">
                <i class="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped></style>
