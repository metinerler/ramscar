<template>
  <div class="admin-login-page">
    <div class="login-card">
      <div class="login-header mb-4">
        <div class="login-logo mb-3">
          <i class="bi bi-shield-fill-check text-primary"></i>
        </div>
        <h1 class="h4 fw-bold mb-1">Admin Girişi</h1>
        <p class="text-muted small">RAMSCAR yönetim paneline erişin</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label class="form-label small fw-semibold">E-posta</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-envelope"></i></span>
            <input
              v-model="email"
              type="email"
              class="form-control"
              placeholder="admin@ramscar.com"
              required
              autocomplete="email"
            />
          </div>
        </div>

        <div class="mb-4">
          <label class="form-label small fw-semibold">Şifre</label>
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-lock"></i></span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              class="form-control"
              placeholder="••••••••"
              required
              autocomplete="current-password"
            />
            <button type="button" class="input-group-text btn-toggle-pw" @click="showPassword = !showPassword">
              <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
            </button>
          </div>
        </div>

        <div v-if="errorMsg" class="alert alert-danger py-2 small mb-3">
          <i class="bi bi-exclamation-circle me-2"></i>{{ errorMsg }}
        </div>

        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          <span v-else><i class="bi bi-box-arrow-in-right me-2"></i></span>
          {{ loading ? 'Giriş yapılıyor...' : 'Giriş Yap' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const { login, isAuthenticated, restoreToken } = useAdminAuth()

restoreToken()
if (isAuthenticated.value) {
  await navigateTo('/admin')
}

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  errorMsg.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    await navigateTo('/admin')
  } catch (err: any) {
    errorMsg.value = err?.data?.message ?? 'Giriş başarısız. E-posta veya şifrenizi kontrol edin.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.admin-login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f1117 0%, #1e293b 100%);
}

.login-card {
  background: #fff;
  border-radius: 16px;
  padding: 2.5rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.4);
}

.login-header { text-align: center; }

.login-logo {
  width: 64px;
  height: 64px;
  background: #eff6ff;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  font-size: 2rem;
}

.btn-toggle-pw {
  cursor: pointer;
  background: #f8fafc;
  border: 1px solid #dee2e6;
  color: #6c757d;
}
.btn-toggle-pw:hover { color: #495057; background: #f1f5f9; }
</style>
