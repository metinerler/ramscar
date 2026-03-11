<template>
  <div>
    <section class="hero-about">
      <div class="container hero-about-content">
        <div class="row">
          <div class="col-lg-9 col-xl-8">
            <div class="hero-copy">
              <div class="hero-eyebrow">
                <span class="eyebrow-dot"></span>
                <span>Kurumsal Yapı</span>
              </div>

              <h1 class="hero-title">
                <span class="hero-title-line">
                  Güvenilir <span class="hero-title-emphasis">Üretim</span>
                </span>
                <span class="hero-title-line hero-title-line-offset">
                  ve Kalıcı <span class="hero-title-emphasis">İş Ortaklığı</span>
                </span>
              </h1>

              <p class="hero-desc">
                RAMS PART Filtre Otomotiv olarak hava, yağ, yakıt ve kabin filtresi
                üretiminde kalite odaklı çalışıyor; distribütörlere, toptancılara ve
                kurumsal müşterilere sürdürülebilir tedarik gücü sunuyoruz.
              </p>

              <div class="hero-actions">
                <Button to="/iletisim" variant="secondary" size="lg" left-icon="bi bi-envelope-fill" label="İletişime Geçin" />
                <Button to="/hizmetler" variant="primary" size="lg" left-icon="bi bi-grid-3x3-gap-fill" label="Hizmetleri İnceleyin" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="about-story-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip">
            <i class="bi bi-buildings me-1"></i>Biz Kimiz
          </span>
          <h2 class="section-title-lg">
            Üretim kabiliyeti ile desteklenen <strong>kurumsal yapı</strong>
          </h2>
          <p class="section-subtitle">
            Operasyon disiplinimizi, ürün yaklaşımımızı ve müşteri ilişkilerimizi aynı
            kalite standardı etrafında şekillendiriyoruz.
          </p>
        </div>

        <div class="story-shell">
          <div class="row g-4 align-items-stretch">
            <div class="col-lg-7">
              <div class="story-copy-card">
                <h3 class="story-title">RAMS PART Filtre Otomotiv</h3>
                <p class="story-lead">
                  Otomotiv yedek parça pazarında filtre üretimi ve toptan tedarik
                  alanına odaklanan firmamız, ürün kalitesi kadar tedarik devamlılığını
                  da işin merkezine yerleştirir.
                </p>
                <p>
                  Hava, yağ, yakıt ve kabin filtresi kategorilerinde geniş ürün gamı ile
                  çalışıyor; OEM uyumlu üretim, özel marka çözümleri ve esnek sipariş
                  yapılarıyla farklı ölçekteki iş ortaklarına çözüm sunuyoruz.
                </p>
                <p>
                  Süreçlerimizi yalnızca satış odağıyla değil; kalite kontrol, ambalaj,
                  stok planlama ve lojistik koordinasyonu dahil bütünsel bir tedarik
                  modeli olarak ele alıyoruz.
                </p>

                <div class="story-points">
                  <article
                    v-for="point in storyPoints"
                    :key="point.title"
                    class="story-point"
                  >
                    <div class="story-point-icon">
                      <i :class="`bi ${point.icon}`"></i>
                    </div>
                    <div>
                      <h4>{{ point.title }}</h4>
                      <p>{{ point.description }}</p>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <div class="col-lg-5">
              <div class="story-visual-card">
                <div class="story-image-wrap">
                  <img
                    src="/as1.png"
                    alt="RAMSCAR üretim ve operasyon"
                    class="story-image"
                  >
                  <div class="story-badge">
                    <i class="bi bi-patch-check-fill"></i>
                    <span>OEM kalite yaklaşımı</span>
                  </div>
                </div>

                <div class="story-highlight-grid">
                  <div
                    v-for="item in highlights"
                    :key="item.label"
                    class="highlight-tile"
                  >
                    <i :class="`bi ${item.icon}`"></i>
                    <strong>{{ item.number }}</strong>
                    <span>{{ item.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="values-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip">
            <i class="bi bi-stars me-1"></i>Kurumsal İlkeler
          </span>
          <h2 class="section-title-lg">
            Bizi tanımlayan <strong>çalışma prensipleri</strong>
          </h2>
          <p class="section-subtitle">
            Kararlarımızı ve müşterilerimizle kurduğumuz ilişkiyi belirleyen temel
            yaklaşımımız.
          </p>
        </div>

        <div class="row g-4">
          <div v-for="value in values" :key="value.title" class="col-lg-4 col-md-6">
            <div class="value-card-modern">
              <div class="value-icon">
                <i :class="`bi ${value.icon}`"></i>
              </div>
              <h3>{{ value.title }}</h3>
              <p>{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="timeline-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip">
            <i class="bi bi-diagram-3 me-1"></i>Operasyon Modeli
          </span>
          <h2 class="section-title-lg">
            İş yapış biçimimizi oluşturan <strong>temel aşamalar</strong>
          </h2>
          <p class="section-subtitle">
            Her projede aynı kalite çizgisini korumak için süreci belirli başlıklar
            altında yönetiyoruz.
          </p>
        </div>

        <div class="timeline-grid">
          <article
            v-for="(item, index) in milestones"
            :key="item.title"
            class="timeline-card"
          >
            <div class="timeline-top">
              <span class="timeline-num">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="timeline-phase">{{ item.phase }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <div class="timeline-foot">
              <span>{{ item.note }}</span>
              <i class="bi bi-arrow-up-right"></i>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="certificates-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip">
            <i class="bi bi-shield-check me-1"></i>Belgelerimiz
          </span>
          <h2 class="section-title-lg">
            Yetkinliğimizi destekleyen <strong>sertifikalar</strong>
          </h2>
          <p class="section-subtitle">
            Üretim ve ticari faaliyetlerimizi resmi ve sektörel standartlarla
            destekliyoruz.
          </p>
        </div>

        <div class="row justify-content-center g-4">
          <div v-for="cert in certificates" :key="cert.title" class="col-lg-3 col-md-4 col-6">
            <div class="cert-card">
              <i :class="`bi ${cert.icon}`"></i>
              <h3>{{ cert.title }}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-band">
      <div class="container">
        <div class="cta-inner">
          <div>
            <span class="cta-chip">Birlikte Çalışalım</span>
            <h2>Markanız için güvenilir üretim ve tedarik altyapısı kurun.</h2>
            <p>
              Ürün, teklif ve iş birliği modelleri için ekibimizle doğrudan iletişime
              geçebilirsiniz.
            </p>
          </div>

          <Button to="/iletisim" variant="secondary" size="lg" left-icon="bi bi-envelope-fill" label="İletişime Geçin" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: pageData } = await useAsyncData('page-hakkimizda', () =>
  $fetch<any>(`${apiBase}/pages/slug/hakkimizda`).catch(() => null)
)

const c = computed(() => pageData.value?.content ?? {})

const storyPoints = computed(() => c.value.storyPoints ?? [
  {
    icon: 'bi-search',
    title: 'İhtiyaca göre çözümleme',
    description: 'Araç uyumu, ürün tipi ve sipariş yapısına göre en uygun filtre çözümünü belirliyoruz.',
  },
  {
    icon: 'bi-check2-circle',
    title: 'Kontrollü kalite süreci',
    description: 'Üretim, kalite kontrol ve ambalaj aşamalarını aynı operasyon çizgisinde takip ediyoruz.',
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Ölçeklenebilir iş modeli',
    description: 'Gelişen müşteri hacmine göre üretim ve sevkiyat planını esnek biçimde yönetebiliyoruz.',
  },
])

const highlights = computed(() => c.value.highlights ?? [
  { icon: 'bi-buildings', number: '12+', label: 'Yıl Deneyim' },
  { icon: 'bi-box-seam', number: '500+', label: 'Ürün Çeşidi' },
  { icon: 'bi-truck', number: '50+', label: 'İş Ortağı' },
  { icon: 'bi-emoji-smile', number: '%98', label: 'Memnuniyet' },
])

const values = computed(() => c.value.values ?? [
  {
    icon: 'bi-shield-check',
    title: 'Kalite Güvencesi',
    description: 'Ürünlerimizi OEM beklentilerine ve tutarlı kalite kontrol süreçlerine göre yönetiyoruz.',
  },
  {
    icon: 'bi-lightning-charge',
    title: 'Hızlı Karar ve Uygulama',
    description: 'Talep, teklif ve sipariş süreçlerinde gereksiz gecikme yaratmadan net ilerliyoruz.',
  },
  {
    icon: 'bi-people-fill',
    title: 'İş Ortaklığı Yaklaşımı',
    description: 'Her müşteriyi ticari ilişki ötesinde, birlikte büyüdüğümüz bir paydaş olarak görüyoruz.',
  },
  {
    icon: 'bi-bar-chart-line',
    title: 'Sürekli Gelişim',
    description: 'Ürün portföyünü, tedarik yapısını ve servis kalitesini düzenli olarak iyileştiriyoruz.',
  },
  {
    icon: 'bi-award',
    title: 'Güvenilirlik',
    description: 'Söz verdiğimiz teslim tarihi, kalite seviyesi ve hizmet kapsamını korumaya odaklanıyoruz.',
  },
  {
    icon: 'bi-globe-americas',
    title: 'Geniş Ticari Erişim',
    description: 'Yurt içi ve yurt dışındaki partnerler için sürdürülebilir tedarik desteği sağlıyoruz.',
  },
])

const milestones = computed(() => c.value.milestones ?? [
  {
    phase: 'Analiz',
    title: 'İhtiyaç ve ürün eşleştirme',
    description: 'Müşterinin talep ettiği ürün ailesi, araç uyumu ve sipariş yapısı teknik olarak netleştirilir.',
    note: 'Doğru ürün planı oluşturulur',
  },
  {
    phase: 'Planlama',
    title: 'Üretim ve stok kurgusu',
    description: 'Talebe göre üretim, stok ve ambalaj planı oluşturularak operasyon kapsamı belirlenir.',
    note: 'Kapasite ve termin netleşir',
  },
  {
    phase: 'Kontrol',
    title: 'Kalite ve paketleme yönetimi',
    description: 'Ürünler kalite kontrol süreçlerinden geçirilir, sevkiyata uygun şekilde hazırlanır.',
    note: 'Standart korunur',
  },
  {
    phase: 'Teslimat',
    title: 'Lojistik ve sürdürülebilir tedarik',
    description: 'Siparişler planlı teslim edilir, devam eden iş birlikleri için düzenli tedarik modeli kurulur.',
    note: 'Uzun vadeli iş akışı sağlanır',
  },
])

const certificates = computed(() => c.value.certificates ?? [
  { icon: 'bi-file-earmark-check', title: 'ISO 9001 Kalite Belgesi' },
  { icon: 'bi-patch-check', title: 'OEM Üretim Yetki Belgesi' },
  { icon: 'bi-award', title: 'Ticaret Odası Üyeliği' },
  { icon: 'bi-shield-check', title: 'CE Uygunluk Belgesi' },
])
</script>

<style scoped>
.hero-about {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: clamp(240px, 30vh, 320px);
  overflow: hidden;
  background: #111;
}

.hero-about::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(120deg, rgba(7, 7, 7, 0.84) 0%, rgba(7, 7, 7, 0.6) 40%, rgba(193, 18, 31, 0.3) 100%),
    url('/g1.jpg') center center / cover no-repeat;
  transform: scale(1.04);
  z-index: 0;
}

.hero-about::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 18% 20%, rgba(193, 18, 31, 0.22), transparent 30%),
    radial-gradient(circle at 82% 78%, rgba(255, 255, 255, 0.08), transparent 22%);
  z-index: 1;
}

.hero-about-content {
  position: relative;
  z-index: 2;
  flex: 0 1 auto;
  display: flex;
  align-items: center;
  width: 100%;
  padding: clamp(1.25rem, 3vh, 2.1rem) 0;
}

.hero-copy {
  max-width: 760px;
  transform: translateY(clamp(10px, 1.4vh, 18px));
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.76);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #c1121f;
  box-shadow: 0 0 0 4px rgba(193, 18, 31, 0.24);
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% {
    box-shadow: 0 0 0 4px rgba(193, 18, 31, 0.24);
  }

  50% {
    box-shadow: 0 0 0 8px rgba(193, 18, 31, 0.1);
  }
}

.hero-title {
  margin-bottom: 0.6rem;
  color: #fff;
  font-size: clamp(1.9rem, 4vw, 3.4rem);
  font-weight: 850;
  line-height: 1;
  letter-spacing: -0.055em;
  text-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
}

.hero-title-line {
  display: block;
}

.hero-title-line + .hero-title-line {
  margin-top: 0.1rem;
}

.hero-title-line-offset {
  padding-left: 0;
}

.hero-title-emphasis {
  position: relative;
  display: inline-block;
  z-index: 0;
}

.hero-title-emphasis::after {
  content: '';
  position: absolute;
  left: -0.05em;
  right: -0.05em;
  bottom: 0.08em;
  height: 0.22em;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(215, 25, 32, 0.98) 0%, rgba(215, 25, 32, 0.18) 100%);
  z-index: -1;
}

.hero-desc {
  max-width: 620px;
  margin-bottom: 0.85rem;
  color: rgba(255, 255, 255, 0.82);
  font-size: clamp(0.95rem, 1.15vw, 1.1rem);
  line-height: 1.6;
  text-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0;
}

.section-header-modern {
  margin-bottom: 3rem;
}

.section-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 1rem;
  margin-bottom: 0.75rem;
  border-radius: 999px;
  background: #fff0f1;
  border: 1px solid rgba(193, 18, 31, 0.18);
  color: #c1121f;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.section-title-lg {
  margin-bottom: 0.75rem;
  color: #171717;
  font-size: clamp(1.9rem, 3.4vw, 2.65rem);
  font-weight: 700;
  line-height: 1.18;
}

.section-title-lg strong {
  color: #c1121f;
  font-weight: 800;
}

.section-subtitle {
  max-width: 620px;
  margin: 0 auto;
  color: #666;
  line-height: 1.7;
}

.about-story-section {
  background: #f8f9fa;
  padding: 5rem 0;
}

.story-shell {
  position: relative;
}

.story-copy-card,
.story-visual-card {
  height: 100%;
  padding: 2.2rem;
  border: 1px solid #ececec;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 14px 40px rgba(17, 17, 17, 0.06);
}

.story-title {
  margin-bottom: 1rem;
  color: #171717;
  font-size: 1.8rem;
  font-weight: 700;
}

.story-lead {
  color: #c1121f;
  font-weight: 600;
}

.story-copy-card p {
  color: #555;
  line-height: 1.8;
}

.story-points {
  display: grid;
  gap: 1rem;
  margin-top: 1.8rem;
}

.story-point {
  display: flex;
  gap: 1rem;
  padding: 1rem 1.05rem;
  border: 1px solid #efefef;
  border-radius: 16px;
  background: #fafafa;
}

.story-point-icon {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: #fff0f1;
}

.story-point-icon i {
  color: #c1121f;
  font-size: 1.15rem;
}

.story-point h4 {
  margin-bottom: 0.3rem;
  color: #171717;
  font-size: 1rem;
  font-weight: 700;
}

.story-point p {
  margin-bottom: 0;
  color: #666;
  font-size: 0.92rem;
  line-height: 1.6;
}

.story-image-wrap {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
}

.story-image {
  width: 100%;
  height: 360px;
  object-fit: cover;
  display: block;
}

.story-badge {
  position: absolute;
  bottom: 18px;
  left: 18px;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1rem;
  border-radius: 14px;
  background: rgba(193, 18, 31, 0.94);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  box-shadow: 0 10px 24px rgba(193, 18, 31, 0.28);
}

.story-highlight-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.2rem;
}

.highlight-tile {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 1rem;
  border: 1px solid #efefef;
  border-radius: 16px;
  background: #fafafa;
}

.highlight-tile i {
  color: #c1121f;
  font-size: 1.15rem;
}

.highlight-tile strong {
  color: #171717;
  font-size: 1.45rem;
  font-weight: 800;
}

.highlight-tile span {
  color: #666;
  font-size: 0.85rem;
}

.values-section {
  background: #fff;
  padding: 5rem 0;
}

.value-card-modern {
  height: 100%;
  padding: 2rem;
  border: 1px solid #ececec;
  border-radius: 20px;
  background: linear-gradient(180deg, #fff 0%, #fbfbfb 100%);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.value-card-modern:hover {
  transform: translateY(-4px);
  border-color: rgba(193, 18, 31, 0.28);
  box-shadow: 0 16px 34px rgba(193, 18, 31, 0.08);
}

.value-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.1rem;
  border-radius: 16px;
  background: #fff0f1;
}

.value-icon i {
  color: #c1121f;
  font-size: 1.4rem;
}

.value-card-modern h3 {
  margin-bottom: 0.65rem;
  color: #171717;
  font-size: 1.12rem;
  font-weight: 700;
}

.value-card-modern p {
  margin-bottom: 0;
  color: #666;
  line-height: 1.7;
}

.timeline-section {
  background: #f8f9fa;
  padding: 5rem 0;
}

.timeline-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.timeline-card {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: 1.8rem;
  border: 1px solid #ececec;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(17, 17, 17, 0.05);
}

.timeline-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.timeline-num {
  color: #c1121f;
  font-size: 1.35rem;
  font-weight: 800;
}

.timeline-phase {
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  background: #fff0f1;
  color: #c1121f;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.timeline-card h3 {
  margin-bottom: 0.7rem;
  color: #171717;
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.35;
}

.timeline-card p {
  flex: 1;
  margin-bottom: 1.1rem;
  color: #666;
  line-height: 1.7;
}

.timeline-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 0.9rem;
  border-top: 1px solid #f0f0f0;
  color: #555;
  font-size: 0.86rem;
  font-weight: 600;
}

.timeline-foot i {
  color: #c1121f;
}

.certificates-section {
  background: #fff;
  padding: 5rem 0;
}

.cert-card {
  height: 100%;
  padding: 2rem 1rem;
  border: 1px solid #ececec;
  border-radius: 18px;
  background: #fafafa;
  text-align: center;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.cert-card:hover {
  transform: translateY(-3px);
  border-color: rgba(193, 18, 31, 0.28);
  box-shadow: 0 12px 24px rgba(193, 18, 31, 0.08);
}

.cert-card i {
  display: block;
  margin-bottom: 0.85rem;
  color: #c1121f;
  font-size: 2rem;
}

.cert-card h3 {
  margin: 0;
  color: #222;
  font-size: 0.92rem;
  font-weight: 600;
  line-height: 1.5;
}

.cta-band {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #c1121f 0%, #850b14 100%);
  padding: 4rem 0;
}

.cta-band::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1), transparent 25%),
    radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.08), transparent 22%);
  pointer-events: none;
}

.cta-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.cta-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.8rem;
  margin-bottom: 0.8rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cta-inner h2 {
  margin-bottom: 0.55rem;
  color: #fff;
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 700;
}

.cta-inner p {
  max-width: 620px;
  margin-bottom: 0;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.7;
}

@media (max-width: 1199px) {
  .timeline-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 991px) {
  .hero-about {
    min-height: auto;
  }

  .hero-about-content {
    padding: 1.2rem 0;
  }

  .hero-copy {
    transform: translateY(10px);
  }

  .story-copy-card,
  .story-visual-card {
    padding: 1.7rem;
  }
}

@media (max-width: 767px) {
  .hero-title {
    font-size: clamp(1.55rem, 8vw, 2.25rem);
    line-height: 1.04;
  }

  .hero-copy {
    transform: translateY(6px);
  }

  .hero-title-line {
    display: block;
  }

  .hero-title-line-offset {
    padding-left: 0;
  }

  .hero-actions {
    gap: 0.55rem;
  }

  .story-image {
    height: 280px;
  }

  .story-highlight-grid,
  .timeline-grid {
    grid-template-columns: 1fr;
  }

  .cta-inner {
    align-items: flex-start;
  }
}
</style>
