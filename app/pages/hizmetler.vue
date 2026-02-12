<template>
  <div>
    <!-- Hero Section -->
    <section class="page-hero bg-navy text-white">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <h1 class="display-4 fw-bold mb-3">Hizmetlerimiz</h1>
            <p class="lead">Gümrük ve dış ticaret alanında sunduğumuz profesyonel hizmetler</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hizmetler Detaylı -->
    <section class="services-detail">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-6" v-for="service in services" :key="service.id">
            <div class="service-card card h-100 p-4">
              <div class="service-header d-flex align-items-start mb-3">
                <div class="service-icon me-3">
                  <i :class="service.icon"></i>
                </div>
                <div>
                  <h3 class="h4 mb-2">{{ service.title }}</h3>
                  <p class="text-secondary mb-0">{{ service.subtitle }}</p>
                </div>
              </div>
              <div class="service-content">
                <p class="mb-3">{{ service.description }}</p>
                <ul class="list-unstyled">
                  <li v-for="(item, index) in service.features" :key="index" class="mb-2">
                    <i class="bi bi-check-circle-fill text-navy me-2"></i>
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Süreç -->
    <section class="process-section bg-light-gray">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Çalışma Sürecimiz</h2>
          <p class="text-secondary">İşlemlerinizi nasıl yönetiyoruz</p>
        </div>
        <div class="row g-4">
          <div class="col-lg-3 col-md-6" v-for="(step, index) in processSteps" :key="index">
            <div class="process-step text-center">
              <div class="step-number mb-3">{{ index + 1 }}</div>
              <h5 class="mb-2">{{ step.title }}</h5>
              <p class="text-secondary mb-0">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section bg-navy text-white">
      <div class="container text-center">
        <h2 class="fw-bold mb-4">Hangi Hizmetimizle İlgileniyorsunuz?</h2>
        <p class="lead mb-4">
          Size özel çözümler için hemen iletişime geçin
        </p>
        <NuxtLink to="/iletisim" class="btn btn-light btn-lg">
          Teklif Alın
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const services = [
  {
    id: 1,
    icon: 'bi bi-box-arrow-in-right',
    title: 'İthalat İşlemleri',
    subtitle: 'Kapsamlı ithalat yönetimi',
    description: 'Tüm ithalat süreçlerinizi baştan sona profesyonel şekilde yönetiyoruz.',
    features: [
      'Gümrük beyannamesi hazırlama',
      'İthalat vergi hesaplama',
      'Belge kontrolü ve tashih',
      'Antrepo ve transit işlemleri',
      'Gümrük öncesi ön inceleme'
    ]
  },
  {
    id: 2,
    icon: 'bi bi-box-arrow-right',
    title: 'İhracat İşlemleri',
    subtitle: 'Hızlı ve güvenli ihracat',
    description: 'İhracat gümrük işlemlerinizi hızlı ve güvenli şekilde gerçekleştiriyoruz.',
    features: [
      'İhracat beyannamesi düzenleme',
      'Teşvik belgesi takibi',
      'Menşe şahadetnamesi',
      'EUR.1 ve ATR belgesi',
      'İhracat vergi iadesi takibi'
    ]
  },
  {
    id: 3,
    icon: 'bi bi-arrow-left-right',
    title: 'Transit İşlemler',
    subtitle: 'Uluslararası taşıma',
    description: 'Uluslararası transit taşımalarınızda yanınızdayız.',
    features: [
      'TIR karnesi işlemleri',
      'T1/T2 belgeleri',
      'Transit takip sistemi',
      'Geçiş ülke mevzuat danışmanlığı',
      'Acil durum yönetimi'
    ]
  },
  {
    id: 4,
    icon: 'bi bi-building',
    title: 'Antrepo Hizmetleri',
    subtitle: 'Gümrüksüz bölge işlemleri',
    description: 'Gümrüksüz bölge ve antrepo işlemleriniz için danışmanlık.',
    features: [
      'Antrepo giriş/çıkış işlemleri',
      'İşleme rejimi danışmanlığı',
      'Serbest bölge işlemleri',
      'Geçici ithalat/ihracat',
      'Antrepo envanter yönetimi'
    ]
  },
  {
    id: 5,
    icon: 'bi bi-file-text',
    title: 'Mevzuat Danışmanlığı',
    subtitle: 'Güncel bilgi ve destek',
    description: 'Güncel gümrük mevzuatı konusunda profesyonel destek.',
    features: [
      'Gümrük mevzuatı danışmanlığı',
      'Dış ticaret mevzuatı',
      'İthalat/ihracat yasakları',
      'Ürün standartları ve izinler',
      'Yaptırım ve ceza danışmanlığı'
    ]
  },
  {
    id: 6,
    icon: 'bi bi-shield-check',
    title: 'GTİP Belirleme',
    subtitle: 'Doğru sınıflandırma',
    description: 'Ürünleriniz için doğru GTİP kodu tespit hizmeti.',
    features: [
      'GTİP araştırma ve analiz',
      'Vergi oranı belirleme',
      'Standart ve izin tespiti',
      'Bağlayıcı tarife bilgisi',
      'Menşe kural analizi'
    ]
  },
  {
    id: 7,
    icon: 'bi bi-calculator',
    title: 'Vergi Hesaplama',
    subtitle: 'Detaylı maliyet analizi',
    description: 'İthalat ve ihracat vergi hesaplamalarınızı yapıyoruz.',
    features: [
      'Gümrük vergisi hesaplama',
      'KDV ve ÖTV hesaplama',
      'İlave vergi ve fonlar',
      'Tercihli tarife uygulaması',
      'Toplam maliyet analizi'
    ]
  },
  {
    id: 8,
    icon: 'bi bi-headset',
    title: '7/24 Destek',
    subtitle: 'Her zaman yanınızda',
    description: 'Her an ulaşabileceğiniz müşteri destek hizmetimiz.',
    features: [
      'Telefon ve email desteği',
      'Acil durum müdahalesi',
      'Online takip sistemi',
      'Düzenli raporlama',
      'Özel hesap yöneticisi'
    ]
  }
]

const processSteps = [
  {
    title: 'İletişim',
    description: 'Talebinizi bize iletin, ilk görüşmeyi yapalım'
  },
  {
    title: 'Analiz',
    description: 'İhtiyaçlarınızı detaylı şekilde analiz edelim'
  },
  {
    title: 'Teklif',
    description: 'Size özel çözüm ve fiyat teklifimizi sunalım'
  },
  {
    title: 'Uygulama',
    description: 'İşlemlerinizi hızlı ve güvenli şekilde gerçekleştirelim'
  }
]
</script>

