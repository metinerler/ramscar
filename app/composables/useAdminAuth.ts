export const useAdminAuth = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const token = useState<string | null>('admin_token', () => {
    if (import.meta.client) {
      return localStorage.getItem('admin_token')
    }
    return null
  })

  const isAuthenticated = computed(() => !!token.value)

  const login = async (email: string, password: string) => {
    const res = await $fetch<{ access_token: string }>(`${apiBase}/auth/login`, {
      method: 'POST',
      body: { email, password },
    })
    token.value = res.access_token
    if (import.meta.client) {
      localStorage.setItem('admin_token', res.access_token)
    }
    return res
  }

  const logout = () => {
    token.value = null
    if (import.meta.client) {
      localStorage.removeItem('admin_token')
    }
    navigateTo('/admin/login')
  }

  const authFetch = async <T = any>(endpoint: string, options: any = {}): Promise<T> => {
    return $fetch<T>(`${apiBase}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.value}`,
        ...options.headers,
      },
    })
  }

  // Restore token from localStorage on client
  const restoreToken = () => {
    if (import.meta.client) {
      const saved = localStorage.getItem('admin_token')
      if (saved && !token.value) {
        token.value = saved
      }
    }
  }

  return { token, isAuthenticated, login, logout, authFetch, restoreToken }
}
