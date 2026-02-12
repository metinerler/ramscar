export const useStrapi = () => {
  const config = useRuntimeConfig()
  const strapiUrl = config.public.strapiUrl

  const fetchApi = async (endpoint: string, options: any = {}) => {
    const url = `${strapiUrl}/api${endpoint}`
    
    try {
      const response = await $fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })
      return response
    } catch (error) {
      console.error('Strapi API Error:', error)
      throw error
    }
  }

  // Blog yazılarını getir
  const getBlogPosts = async (params: any = {}) => {
    return await fetchApi('/blog-posts', {
      params: {
        populate: '*',
        ...params,
      },
    })
  }

  // Tek blog yazısını getir
  const getBlogPost = async (slug: string) => {
    return await fetchApi(`/blog-posts`, {
      params: {
        filters: {
          slug: {
            $eq: slug,
          },
        },
        populate: '*',
      },
    })
  }

  // İletişim formu gönder
  const submitContactForm = async (data: any) => {
    return await fetchApi('/contact-forms', {
      method: 'POST',
      body: data,
    })
  }

  // Hizmetleri getir
  const getServices = async () => {
    return await fetchApi('/services', {
      params: {
        populate: '*',
      },
    })
  }

  return {
    fetchApi,
    getBlogPosts,
    getBlogPost,
    submitContactForm,
    getServices,
  }
}
