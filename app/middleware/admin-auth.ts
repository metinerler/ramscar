export default defineNuxtRouteMiddleware((to) => {
  if (to.path === '/admin/login') return

  // SSR'da localStorage yok, sadece client'ta kontrol et
  if (import.meta.server) return

  const { isAuthenticated, restoreToken } = useAdminAuth()
  restoreToken()

  if (!isAuthenticated.value) {
    return navigateTo('/admin/login')
  }
})
