export const useSiteSettings = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const { data: settings } = useAsyncData('site-settings', () =>
    $fetch<Record<string, any>>(`${apiBase}/settings`).catch(() => null)
  )

  const get = (key: string, fallback = '') => settings.value?.[key] ?? fallback

  return { settings, get }
}
