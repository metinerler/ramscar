<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin-auth' })

const route = useRoute()
const { authFetch } = useAdminAuth()
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const id = route.params.id as string
const isNew = id === 'yeni'
const saving = ref(false)

const form = reactive({
  title: '', slug: '', content: '', excerpt: '', category: '',
  image: '', date: '', readTime: 5, published: true, author: ''
})

if (!isNew) {
  const { data } = await useAsyncData(`admin-blog-${id}`, () =>
    $fetch<any>(`${apiBase}/blog/${id}`)
  )
  if (data.value) {
    Object.assign(form, { ...data.value, date: data.value.date ? data.value.date.slice(0, 10) : '' })
  }
}

const autoSlug = () => {
  if (isNew) {
    form.slug = form.title
      .toLowerCase()
      .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
      .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }
}

const save = async () => {
  if (!form.title || !form.slug) return
  saving.value = true
  try {
    if (isNew) {
      await authFetch('/blog', { method: 'POST', body: form })
    } else {
      await authFetch(`/blog/${id}`, { method: 'PUT', body: form })
    }
    navigateTo('/admin/blog')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <div class="admin-page-header">
      <NuxtLink to="/admin/blog" class="btn-admin btn-admin-outline btn-admin-sm">
        <i class="bi bi-arrow-left"></i> Geri
      </NuxtLink>
      <h2>{{ isNew ? 'Yeni Blog Yazısı' : 'Yazıyı Düzenle' }}</h2>
    </div>

    <div class="admin-card">
      <div class="admin-card-body">
        <div class="row g-3">
          <div class="col-12">
            <label class="admin-form-label">Başlık *</label>
            <input v-model="form.title" class="admin-input" @input="autoSlug" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Slug</label>
            <input v-model="form.slug" class="admin-input" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Kategori</label>
            <input v-model="form.category" class="admin-input" placeholder="Haber" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Yazar</label>
            <input v-model="form.author" class="admin-input" />
          </div>
          <div class="col-md-6">
            <label class="admin-form-label">Tarih</label>
            <AdminDatepicker v-model="form.date" placeholder="Tarih seç" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label">Okuma Süresi (dk)</label>
            <input v-model.number="form.readTime" class="admin-input" type="number" min="1" />
          </div>
          <div class="col-md-3">
            <label class="admin-form-label" style="margin-bottom:0.35rem">Durum</label>
            <label class="admin-toggle">
              <input type="checkbox" v-model="form.published" />
              <span class="admin-toggle-track"></span>
              <span class="admin-toggle-label">Yayında</span>
            </label>
          </div>
          <div class="col-12">
            <label class="admin-form-label">Resim URL</label>
            <input v-model="form.image" class="admin-input" placeholder="/blog/resim.jpg" />
          </div>
          <div class="col-12">
            <label class="admin-form-label">Özet</label>
            <textarea v-model="form.excerpt" class="admin-textarea" rows="2"></textarea>
          </div>
          <div class="col-12">
            <label class="admin-form-label">İçerik (HTML/Metin)</label>
            <textarea v-model="form.content" class="admin-textarea" rows="8"></textarea>
          </div>
        </div>
      </div>
      <div class="admin-card-footer">
        <NuxtLink to="/admin/blog" class="btn-admin btn-admin-outline">İptal</NuxtLink>
        <button class="btn-admin btn-admin-primary" @click="save" :disabled="saving">
          <div v-if="saving" class="admin-spinner" style="width:16px;height:16px;border-width:2px"></div>
          <template v-else><i class="bi bi-check-lg"></i> Kaydet</template>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
