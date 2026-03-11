// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  app: {
    head: {
      title: 'RAMSCAR - Otomotiv Filtre Üretimi ve Tedarik',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'RAMS PART FİLTRE OTOMOTİV SANAYİ VE TİCARET LİMİTED ŞİRKETİ — Hava, yağ, yakıt ve kabin filtresi üretimi ve toptan tedarik.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css' }
      ]
    }
  },

  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '~/assets/scss/main.scss',
    '~/assets/scss/admin.scss'
  ],

  modules: [],

  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:4000/api'
    }
  }
})
