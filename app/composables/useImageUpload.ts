export const useImageUpload = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase
  const token = useState<string | null>('admin_token')

  const uploading = ref(false)

  const uploadImage = async (file: File): Promise<string | null> => {
    uploading.value = true
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await $fetch<{ url: string }>(`${apiBase}/upload`, {
        method: 'POST',
        body: formData,
        headers: { Authorization: `Bearer ${token.value}` },
      })
      return res.url
    } catch (e) {
      console.error('Resim yükleme hatası:', e)
      return null
    } finally {
      uploading.value = false
    }
  }

  const resolveImageUrl = (url: string | null | undefined): string => {
    if (!url) return ''
    if (url.startsWith('http')) return url
    if (url.startsWith('/api/upload/')) return `${apiBase.replace('/api', '')}${url}`
    return url
  }

  return { uploadImage, uploading, resolveImageUrl }
}
