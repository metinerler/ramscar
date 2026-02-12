// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  app: {
    head: {
      title: 'Gümrük Müşavirliği - İthalat İhracat Danışmanlığı',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Profesyonel gümrük müşavirliği ve uluslararası ticaret danışmanlık hizmetleri' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  css: [
    'bootstrap/dist/css/bootstrap.min.css'
  ],

  modules: [],

  runtimeConfig: {
    public: {
      strapiUrl: 'http://localhost:1337'
    }
  }
})
