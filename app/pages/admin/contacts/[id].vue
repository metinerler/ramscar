<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string

const { data: item, pending } = await useAsyncData(`admin-contact-${id}`, async () => {
  const contact = await $fetch<any>(`${apiBase}/contacts/${id}`)
  if (contact && !contact.isRead) {
    await authFetch(`/contacts/${id}/read`, { method: 'PATCH' })
    contact.isRead = true
  }
  return contact
})

const formatDate = (d: string) => d ? new Date(d).toLocaleString('tr-TR') : '—'
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/contacts" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>İletişim Formu Detayı</h2>
    </div>

    <div v-if="pending" class="admin-card">
      <div class="admin-empty"><div class="admin-spinner" style="margin:0 auto"></div></div>
    </div>
    <div v-else-if="item" class="admin-card">
      <div class="admin-card-body">
        <dl class="row g-3" style="font-size:0.88rem">
          <dt class="col-sm-3" style="color:#64748b;font-weight:500">İsim</dt>
          <dd class="col-sm-9">{{ item.name }}</dd>

          <dt class="col-sm-3" style="color:#64748b;font-weight:500">E-posta</dt>
          <dd class="col-sm-9"><a :href="`mailto:${item.email}`" style="color:var(--admin-accent)">{{ item.email }}</a></dd>

          <dt class="col-sm-3" style="color:#64748b;font-weight:500">Telefon</dt>
          <dd class="col-sm-9">{{ item.phone ?? '—' }}</dd>

          <dt class="col-sm-3" style="color:#64748b;font-weight:500">Hizmet Türü</dt>
          <dd class="col-sm-9">{{ item.serviceType ?? '—' }}</dd>

          <dt class="col-sm-3" style="color:#64748b;font-weight:500">Tarih</dt>
          <dd class="col-sm-9">{{ formatDate(item.createdAt) }}</dd>

          <dt class="col-sm-3" style="color:#64748b;font-weight:500">Mesaj</dt>
          <dd class="col-sm-9">
            <div style="background:#f8fafc;border-radius:8px;padding:0.75rem;white-space:pre-wrap;font-size:0.88rem">{{ item.message }}</div>
          </dd>
        </dl>
      </div>
      <div class="admin-card-footer">
        <NuxtLink to="/admin/contacts" class="btn-admin btn-admin-outline">Geri Dön</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
