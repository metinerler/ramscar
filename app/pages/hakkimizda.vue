<template>
  <div>
    <!-- Hero Section -->
    <section class="page-hero bg-navy text-white">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <h1 class="display-4 fw-bold mb-3">Hakkımızda</h1>
            <p class="lead">Gümrük müşavirliği alanında 20 yılı aşkın deneyim</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Firma Tanıtımı -->
    <section class="company-intro">
      <div class="container">
        <div class="row align-items-center mb-5">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <h2 class="fw-bold text-navy mb-4">Kimiz?</h2>
            <p class="mb-3">
              1996 yılından bu yana gümrük müşavirliği ve uluslararası ticaret 
              danışmanlığı alanında hizmet veren firmamız, sektördeki derin 
              bilgi birikimi ve deneyimiyle müşterilerine en kaliteli hizmeti 
              sunmaktadır.
            </p>
            <p class="mb-3">
              Uzman kadromuz ve modern teknoloji altyapımızla, ithalat, ihracat, 
              transit ve antrepo işlemlerinizi hızlı, güvenli ve mevzuata uygun 
              şekilde gerçekleştiriyoruz.
            </p>
            <p>
              Müşteri memnuniyeti odaklı çalışma anlayışımızla, sektörde 
              güvenilir ve tercih edilen bir iş ortağı olmayı sürdürüyoruz.
            </p>
          </div>
          <div class="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop" 
              alt="Ekibimiz" 
              class="img-fluid rounded shadow-lg"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Değerlerimiz -->
    <section class="values-section bg-light-gray">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Değerlerimiz</h2>
          <p class="text-secondary">Çalışma prensiplerin ve kurumsal değerlerimiz</p>
        </div>
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="value in values" :key="value.title">
            <div class="card h-100 text-center p-4">
              <div class="value-icon mx-auto mb-3">
                <i :class="value.icon"></i>
              </div>
              <h5 class="card-title">{{ value.title }}</h5>
              <p class="card-text text-secondary">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sayılarla Başarı -->
    <section class="achievements-section">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Başarılarımız</h2>
          <p class="text-secondary">Rakamlarla ifade edilen deneyimimiz</p>
        </div>
        <div class="row text-center g-4">
          <div class="col-lg-3 col-md-6" v-for="stat in stats" :key="stat.label">
            <div class="achievement-item">
              <div class="achievement-icon mb-3">
                <i :class="stat.icon"></i>
              </div>
              <h3 class="achievement-number text-navy fw-bold">{{ stat.number }}</h3>
              <p class="achievement-label text-secondary">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Yetki Belgeleri -->
    <section class="certificates-section bg-light-gray">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Yetki ve Sertifikalarımız</h2>
          <p class="text-secondary">Resmi kurumlar tarafından verilen yetkilendirmeler</p>
        </div>
        <div class="row justify-content-center g-4">
          <div class="col-lg-3 col-md-4 col-6" v-for="cert in certificates" :key="cert.title">
            <div class="certificate-card card h-100 text-center p-4">
              <div class="certificate-icon mb-3">
                <i :class="cert.icon"></i>
              </div>
              <h6 class="card-title mb-0">{{ cert.title }}</h6>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ekibimiz -->
    <section class="team-section">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold text-navy">Uzman Ekibimiz</h2>
          <p class="text-secondary">Alanında deneyimli profesyoneller</p>
        </div>
        <div class="row g-4">
          <div class="col-lg-3 col-md-6" v-for="member in team" :key="member.name">
            <div class="card text-center">
              <div class="team-photo">
                <img :src="member.photo" :alt="member.name" class="card-img-top">
              </div>
              <div class="card-body">
                <h5 class="card-title mb-1">{{ member.name }}</h5>
                <p class="text-secondary mb-0">{{ member.position }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section bg-navy text-white">
      <div class="container text-center">
        <h2 class="fw-bold mb-4">Bizimle Çalışmak İster misiniz?</h2>
        <p class="lead mb-4">
          Gümrük işlemleriniz için profesyonel destek almak üzere 
          bizimle iletişime geçin
        </p>
        <NuxtLink to="/iletisim" class="btn btn-light btn-lg">
          İletişime Geçin
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const values = [
  {
    icon: 'bi bi-shield-check',
    title: 'Güvenilirlik',
    description: 'Müşterilerimize karşı dürüst ve şeffaf olmak en önemli ilkemizdir.'
  },
  {
    icon: 'bi bi-lightning-charge',
    title: 'Hız ve Etkinlik',
    description: 'İşlemlerinizi en kısa sürede ve en etkili şekilde tamamlıyoruz.'
  },
  {
    icon: 'bi bi-people',
    title: 'Müşteri Odaklılık',
    description: 'Müşteri memnuniyeti bizim için her şeyden önce gelir.'
  },
  {
    icon: 'bi bi-graph-up',
    title: 'Sürekli Gelişim',
    description: 'Kendimizi ve hizmet kalitemizi sürekli geliştiriyoruz.'
  },
  {
    icon: 'bi bi-award',
    title: 'Profesyonellik',
    description: 'Tüm işlemlerimizi en yüksek profesyonel standartlarda yürütüyoruz.'
  },
  {
    icon: 'bi bi-book',
    title: 'Uzmanlık',
    description: 'Sektördeki derin bilgi ve tecrübemizle yanınızdayız.'
  }
]

const stats = [
  {
    icon: 'bi bi-calendar-check',
    number: '20+',
    label: 'Yıllık Deneyim'
  },
  {
    icon: 'bi bi-briefcase',
    number: '500+',
    label: 'Aktif Müşteri'
  },
  {
    icon: 'bi bi-box-seam',
    number: '10K+',
    label: 'Tamamlanan İşlem'
  },
  {
    icon: 'bi bi-emoji-smile',
    number: '%99',
    label: 'Müşteri Memnuniyeti'
  }
]

const certificates = [
  {
    icon: 'bi bi-file-earmark-check',
    title: 'Gümrük Müşavirliği Yetki Belgesi'
  },
  {
    icon: 'bi bi-patch-check',
    title: 'ISO 9001 Kalite Belgesi'
  },
  {
    icon: 'bi bi-award',
    title: 'Ticaret Odası Üyelik Belgesi'
  },
  {
    icon: 'bi bi-shield-check',
    title: 'Yetkilendirilmiş Gümrük Müşaviri'
  }
]

const team = [
  {
    name: 'Ahmet Yılmaz',
    position: 'Gümrük Müşaviri',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop'
  },
  {
    name: 'Elif Demir',
    position: 'Gümrük Müşaviri',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop'
  },
  {
    name: 'Mehmet Kaya',
    position: 'Dış Ticaret Uzmanı',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop'
  },
  {
    name: 'Zeynep Şahin',
    position: 'Müşteri İlişkileri Müdürü',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop'
  }
]
</script>

