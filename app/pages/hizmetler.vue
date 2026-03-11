<template>
  <div>

    <!-- ══════════════ HERO ══════════════ -->
    <section class="hero-hizmetler">

      <div class="container hero-content">
        <div class="col-lg-7 hero-copy">
          <div class="hero-eyebrow">
            <span class="eyebrow-dot"></span>
            <span>Üretim & Tedarik Çözümleri</span>
          </div>
          <h1 class="hero-title">
            <span class="hero-title-line">
              Filtre <span class="hero-title-emphasis">Üretimi</span>
            </span>
            <span class="hero-title-line hero-title-line-offset">
              <span class="hero-title-tag">OEM</span>
              <span class="hero-title-emphasis">Tedarik</span>
            </span>
          </h1>
          <p class="hero-desc">
            Otomotiv filtre üretiminden OEM çözümlerine, toptan tedarikten
            teknik danışmanlığa kadar eksiksiz hizmet yelpazesiyle yanınızdayız.
          </p>
          <div class="hero-actions">
            <Button to="/iletisim" variant="secondary" size="lg" left-icon="bi bi-envelope-fill" label="Teklif Alın" />
            <Button to="/urunler" variant="primary" size="lg" left-icon="bi bi-grid-3x3-gap-fill" label="Ürünleri Gör" />
          </div>
        </div>
      </div>

      <!-- Feature Band -->
      <div class="hero-feature-band">
        <div class="hfb-item" v-for="(f, i) in heroBand" :key="i">
          <i :class="`bi ${f.icon} hfb-icon`"></i>
          <h6 class="hfb-title">{{ f.title }}</h6>
        </div>
      </div>

    </section>

    <!-- ══════════════ HİZMETLER KART GRID ══════════════ -->
    <section class="services-grid-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip"><i class="bi bi-grid-3x3-gap me-1"></i>Ne Yapıyoruz</span>
          <h2 class="section-title-lg">Üretim ve Çözüm <strong>Alanlarımız</strong></h2>
          <p class="section-subtitle">Distribütörler, toptancılar ve kurumsal iş ortakları için kapsamlı hizmetler</p>
        </div>

        <!-- Hizmet Tab Seçici -->
        <div class="service-tabs">
          <button
            v-for="service in services"
            :key="service.id"
            :class="['stab', currentActiveId === service.id ? 'active' : '']"
            @click="activeService = service.id"
          >
            <i :class="`bi ${service.icon} me-2`"></i>{{ service.shortTitle }}
          </button>
        </div>

        <!-- Aktif Hizmet Detayı -->
        <transition name="fade-slide" mode="out-in">
          <div class="service-detail-panel" :key="String(currentActiveId)" v-if="currentService">
            <div class="row g-0 align-items-stretch">
              <div class="col-lg-6">
                <div class="sdp-left">
                  <div class="sdp-icon-wrap">
                    <i :class="`bi ${currentService.icon}`"></i>
                  </div>
                  <h3 class="sdp-title">{{ currentService.title }}</h3>
                  <p class="sdp-sub">{{ currentService.subtitle }}</p>
                  <p class="sdp-desc">{{ currentService.description }}</p>
                  <NuxtLink to="/iletisim" class="sdp-cta">
                    Bu Hizmet İçin Teklif Al <i class="bi bi-arrow-right ms-2"></i>
                  </NuxtLink>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="sdp-right">
                  <h6 class="sdp-feat-title"><i class="bi bi-check2-all me-2"></i>Özellikler & Kapsam</h6>
                  <ul class="sdp-features">
                    <li v-for="(item, i) in currentService.features" :key="i">
                      <span class="sdp-feat-num">{{ String(i+1).padStart(2,'0') }}</span>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </transition>

        <!-- Tüm Hizmet Kartları (ufak) -->
        <div class="row g-4 mt-4">
          <div class="col-lg-4 col-md-6" v-for="service in services" :key="`card-${service.id}`">
            <div
              :class="['service-mini-card', currentActiveId === service.id ? 'active' : '']"
              @click="activeService = service.id"
            >
              <div class="smc-icon"><i :class="`bi ${service.icon}`"></i></div>
              <div class="smc-body">
                <h5 class="smc-title">{{ service.title }}</h5>
                <p class="smc-sub">{{ service.subtitle }}</p>
              </div>
              <i class="bi bi-arrow-right-circle smc-arrow"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════ SÜREÇ ══════════════ -->
    <section class="process-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip"><i class="bi bi-arrow-repeat me-1"></i>Nasıl Çalışıyoruz</span>
          <h2 class="section-title-lg">Çalışma <strong>Sürecimiz</strong></h2>
          <p class="section-subtitle">Talepten teslimat aşamasına kadar şeffaf ve hızlı süreç yönetimi</p>
        </div>
        <div class="process-shell">
          <div class="process-track">
            <div class="process-step-modern" v-for="(step, index) in processSteps" :key="index">
              <div class="step-node">
                <span class="step-node-num">{{ String(index + 1).padStart(2, '0') }}</span>
              </div>

              <article class="process-card-modern">
                <div class="step-card-top">
                  <span class="step-phase">{{ step.phase }}</span>
                </div>

                <div class="step-icon-wrap"><i :class="`bi ${step.icon}`"></i></div>
                <h5 class="step-title">{{ step.title }}</h5>
                <p class="step-desc">{{ step.description }}</p>

                <div class="step-card-foot">
                  <span>{{ step.note }}</span>
                  <i class="bi bi-arrow-up-right"></i>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════ AVANTAJLAR ══════════════ -->
    <section class="advantages-section">
      <div class="container">
        <div class="section-header-modern text-center">
          <span class="section-chip"><i class="bi bi-star-fill me-1"></i>Neden Biz</span>
          <h2 class="section-title-lg">RAMSCAR <strong>Farkı</strong></h2>
          <p class="section-subtitle">Rakiplerimizden bizi ayıran temel değerler ve güçlü yönlerimiz</p>
        </div>
        <div class="row g-4">
          <div class="col-lg-4 col-md-6" v-for="(adv, i) in advantages" :key="adv.title">
            <div class="advantage-card-v2">
              <div class="adv-num">{{ String(i+1).padStart(2,'0') }}</div>
              <div class="adv-icon-v2"><i :class="`bi ${adv.icon}`"></i></div>
              <h5 class="adv-title">{{ adv.title }}</h5>
              <p class="adv-desc">{{ adv.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════ CTA ══════════════ -->
    

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const heroBand = [
  { icon: 'bi-wind',             title: 'Hava Filtresi',   sub: 'Motor hava filtrasyonu' },
  { icon: 'bi-droplet-fill',     title: 'Yağ Filtresi',    sub: 'Motor yağı koruma' },
  { icon: 'bi-fuel-pump-fill',   title: 'Yakıt Filtresi',  sub: 'Yakıt sistemi güvenliği' },
  { icon: 'bi-fan',              title: 'Kabin Filtresi',  sub: 'İç mekan hava kalitesi' },
  { icon: 'bi-patch-check-fill', title: 'OEM Üretim',      sub: 'Özel marka & seri üretim' },
]

// Static fallback services (shown when API returns empty)
const fallbackServices = [
  {
    id: 1,
    icon: 'bi-wind',
    shortTitle: 'Hava Filtresi',
    title: 'Hava Filtresi Üretimi',
    subtitle: 'Yüksek performanslı motor hava filtresi',
    description: 'Motor ömrünü uzatan, yüksek toz tutma kapasiteli hava filtresi üretimi yapıyoruz.',
    features: ['Euro normlarına uygun tasarım', 'Geniş araç uyum listesi', 'OEM üretim seçeneği', 'Toptan fiyat avantajı']
  },
  {
    id: 2,
    icon: 'bi-droplet-fill',
    shortTitle: 'Yağ Filtresi',
    title: 'Yağ Filtresi Üretimi',
    subtitle: 'Motor koruma filtre çözümleri',
    description: 'Motor yağını temiz tutarak motor ömrünü uzatan yağ filtresi üretimi.',
    features: ['Yüksek basınç dayanımı', 'Anti-dren valf sistemi', 'CE ve ISO sertifikası', 'Özel ambalaj seçeneği']
  },
  {
    id: 3,
    icon: 'bi-fuel-pump-fill',
    shortTitle: 'Yakıt Filtresi',
    title: 'Yakıt Filtresi Üretimi',
    subtitle: 'Yakıt sistemi koruma filtreleri',
    description: 'Yakıt sistemini koruyan hassas filtrasyon çözümleri.',
    features: ['Benzin ve dizel uyumlu', 'Su separator seçeneği', 'Yüksek akış kapasitesi', 'OEM uyumlu standartlar']
  },
  {
    id: 4,
    icon: 'bi-fan',
    shortTitle: 'Kabin Filtresi',
    title: 'Kabin Filtresi Üretimi',
    subtitle: 'İç mekan hava kalitesi filtreleri',
    description: 'Araç kabin hava kalitesini artıran filtreler.',
    features: ['Aktif kömür seçeneği', 'HEPA sınıfı filtre', 'Kolay montaj tasarımı', 'Antibakteriyel kaplama']
  },
  {
    id: 5,
    icon: 'bi-patch-check-fill',
    shortTitle: 'OEM Üretim',
    title: 'OEM / Özel Üretim',
    subtitle: 'Müşteriye özel marka ve üretim',
    description: 'Kendi markanızla OEM standartlarında özel filtre üretimi.',
    features: ['Müşteri logosu ve ambalaj', 'Ürün geliştirme desteği', 'NDA ile gizlilik güvencesi', 'Seri üretim kapasitesi']
  },
  {
    id: 6,
    icon: 'bi-truck',
    shortTitle: 'Toptan Tedarik',
    title: 'Toptan Tedarik & Lojistik',
    subtitle: 'Güvenilir tedarik zinciri yönetimi',
    description: 'Distribütörler ve toptancılar için tedarik ve lojistik çözümleri.',
    features: ['Esnek sipariş miktarları', 'Türkiye geneli kargo ağı', 'İhracat desteği', 'Öncelikli müşteri servisi']
  },
]

const { data: apiServices } = await useAsyncData('hizmetler-services', () =>
  $fetch<any[]>(`${apiBase}/services?active=true`)
)

const services = computed(() => {
  const list = apiServices.value?.filter(s => s.active !== false) ?? []
  if (!list.length) return fallbackServices
  return list.map((s, i) => ({
    id: s.id ?? i + 1,
    icon: s.icon ?? 'bi-gear-fill',
    shortTitle: s.shortTitle ?? s.title,
    title: s.title,
    subtitle: s.subtitle ?? '',
    description: s.description ?? '',
    features: Array.isArray(s.features) ? s.features : [],
  }))
})

const activeService = ref<string | number | null>(null)
const firstServiceId = computed(() => services.value[0]?.id ?? null)
const currentActiveId = computed(() => activeService.value ?? firstServiceId.value)
const currentService = computed(() => services.value.find(s => s.id === currentActiveId.value))

const processSteps = [
  { icon: 'bi-chat-dots-fill',   phase: 'İlk Temas',        title: 'İletişim', description: 'Talebinizi bize iletin, ihtiyaçlarınızı birlikte netleştirelim.', note: 'Talebi topluyoruz' },
  { icon: 'bi-search',           phase: 'Teknik İnceleme',  title: 'Analiz',   description: 'Ürün tipi, adet ve özel gereksinimleri araç uyumu ile analiz edelim.', note: 'Uyumu netleştiriyoruz' },
  { icon: 'bi-file-earmark-text',phase: 'Fiyatlama',        title: 'Teklif',   description: 'Size özel fiyat, termin ve üretim kapsamını net bir teklif halinde sunalım.', note: 'Planı oluşturuyoruz' },
  { icon: 'bi-gear-fill',        phase: 'Üretim Planı',     title: 'Üretim',   description: 'Onaylanan sipariş için üretim, kalite kontrol ve ambalaj sürecini başlatalım.', note: 'Kaliteyi kontrol ediyoruz' },
  { icon: 'bi-box-seam-fill',    phase: 'Sevkiyat',         title: 'Teslimat', description: 'Hazırlanan siparişi hızlı ve güvenli lojistik akışıyla adresinize ulaştıralım.', note: 'Sevkiyatı tamamlıyoruz' },
]

const advantages = [
  { icon: 'bi-award-fill',          title: 'OEM Kalite Standardı',    desc: 'Tüm ürünlerimiz orijinal uyumlu standartlarda üretilmektedir.' },
  { icon: 'bi-gear-wide-connected', title: 'Geniş Ürün Yelpazesi',    desc: 'Hava, yağ, yakıt ve kabin filtresinde 500+ ürün çeşidi.' },
  { icon: 'bi-graph-up-arrow',      title: 'Rekabetçi Fiyat',         desc: 'Direkt fabrika üretimi ile piyasanın en uygun fiyatları.' },
  { icon: 'bi-headset',             title: '7/24 Teknik Destek',       desc: 'Teknik ve satış desteği ile her zaman yanınızdayız.' },
  { icon: 'bi-boxes',               title: 'Stok Güvencesi',           desc: 'Geniş stok altyapımızla hızlı ve güvenilir teslimat.' },
  { icon: 'bi-globe2',              title: 'İhracat Tecrübesi',        desc: 'Yurt dışı müşterilere düzenli ihracat altyapısı.' },
]

const refLogos = ['Distribütör Ağı', 'Yedek Parça Zincirleri', 'Araç Bakım Merkezleri', 'İhracat Müşterileri', 'OEM Ortakları']
</script>

<style scoped>
/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
.hero-hizmetler {
  --hero-band-height: 84px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: clamp(620px, 74vh, 780px);
  overflow: hidden;
}
.hero-hizmetler::before {
  content: '';
  position: absolute; inset: 0;
  background: url('/hero1.png') center center / cover no-repeat;
  z-index: 0;
}
.hero-hizmetler::after {
  content: '';
  position: absolute; inset: 0;
  background: rgba(0,0,0,0.72);
  z-index: 1;
}
.hero-bg { display: none; }
.hero-overlay { display: none; }
.hero-content {
  position: relative; z-index: 2;
  padding: clamp(4.25rem, 10vh, 6.5rem) 0 calc(1.35rem + var(--hero-band-height));
  flex: 1 1 auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.hero-copy {
  max-width: 760px;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

/* Hero eyebrow */
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 0.5rem;
  color: rgba(255,255,255,0.75); font-size: 0.82rem;
  font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
  margin-bottom: 1.1rem;
  justify-content: flex-start;
}
.eyebrow-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #c1121f; display: inline-block;
  box-shadow: 0 0 0 4px rgba(193,18,31,0.25);
  animation: pulse-dot 2s ease-in-out infinite;
}
@keyframes pulse-dot {
  0%, 100% { box-shadow: 0 0 0 4px rgba(193,18,31,0.25); }
  50% { box-shadow: 0 0 0 8px rgba(193,18,31,0.12); }
}

/* Hero title */
.hero-title {
  font-size: clamp(3.8rem, 8.2vw, 6.6rem);
  font-weight: 850; color: white; line-height: 0.94;
  letter-spacing: -0.055em;
  margin-bottom: 1.5rem;
  text-wrap: balance;
  text-shadow: 0 14px 36px rgba(0,0,0,0.35);
}
.hero-title-line {
  display: flex;
  align-items: flex-end;
  gap: 0.72rem;
}
.hero-title-line + .hero-title-line {
  margin-top: 0.2rem;
}
.hero-title-line-offset {
  padding-left: clamp(0.5rem, 1.6vw, 1.4rem);
}
.hero-title-tag {
  display: inline-block;
  font-size: 0.3em;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.72);
  padding-bottom: 0.72em;
  text-shadow: none;
}
.hero-title-emphasis {
  position: relative;
  display: inline-block;
  color: white;
  z-index: 0;
}
.hero-title-emphasis::after {
  content: '';
  position: absolute;
  left: -0.04em;
  right: -0.04em;
  bottom: 0.09em;
  height: 0.22em;
  background: linear-gradient(90deg, rgba(215,25,32,0.95) 0%, rgba(215,25,32,0.18) 100%);
  border-radius: 999px;
  z-index: -1;
}
.hero-desc {
  color: rgba(255,255,255,0.82);
  font-size: clamp(1.05rem, 1.4vw, 1.3rem);
  line-height: 1.75;
  margin-bottom: 1.5rem;
  max-width: 640px;
  text-align: left;
  text-shadow: 0 8px 24px rgba(0,0,0,0.28);
}

/* Hero buttons */
.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: flex-start;
  margin-bottom: 1.25rem;
}
/* Hero stats row */
.hero-stats-row {
  display: flex; gap: 2rem; flex-wrap: wrap;
  border-top: 1px solid rgba(255,255,255,0.15);
  padding-top: 1.5rem;
}
.hstat { display: flex; flex-direction: column; }
.hstat-num { font-size: 1.6rem; font-weight: 800; color: white; line-height: 1; }
.hstat-lbl { font-size: 0.78rem; color: rgba(255,255,255,0.55); margin-top: 0.2rem; }

/* Hero panel cards */
.hero-cards-panel {
  display: flex; flex-direction: column; gap: 0.75rem;
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px; padding: 1.5rem;
}
.hcp-card {
  display: flex; align-items: center; gap: 1rem;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px; padding: 0.9rem 1.1rem;
  transition: all 0.2s;
}
.hcp-card:hover { background: rgba(193,18,31,0.2); border-color: rgba(193,18,31,0.4); }
.hcp-icon {
  width: 40px; height: 40px; border-radius: 10px;
  background: rgba(193,18,31,0.25); display: flex;
  align-items: center; justify-content: center; flex-shrink: 0;
}
.hcp-icon i { color: #ff6b7a; font-size: 1.1rem; }
.hcp-title { color: white; font-weight: 600; font-size: 0.88rem; }
.hcp-sub { color: rgba(255,255,255,0.5); font-size: 0.75rem; }

/* ══════════════════════════════════════════
   HERO FEATURE BAND
══════════════════════════════════════════ */
.hero-feature-band {
  display: flex;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  flex-shrink: 0;
  border-top: 1px solid rgba(255,255,255,0.1);
  background: rgba(0,0,0,0.65);
  backdrop-filter: blur(10px);
}
.hfb-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1.4rem 1.75rem;
  border-right: 1px solid rgba(255,255,255,0.1);
  transition: background 0.2s;
  cursor: default;
}
.hfb-item:last-child { border-right: none; }
.hfb-item:hover { background: rgba(255,255,255,0.06); }
.hfb-icon {
  font-size: 1.5rem;
  color: rgba(255,255,255,0.6);
  flex-shrink: 0;
}
.hfb-title {
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  margin: 0;
  white-space: nowrap;
}
@media (max-width: 991px) {
  .hero-hizmetler {
    --hero-band-height: 0px;
    min-height: auto;
  }
  .hero-content {
    padding: 2rem 0 1rem;
  }
  .hero-feature-band {
    position: relative;
  }
  .hero-title {
    font-size: clamp(3rem, 12vw, 4.6rem);
  }
  .hero-title-line {
    gap: 0.55rem;
  }
  .hero-title-line-offset {
    padding-left: 0.4rem;
  }
  .hero-title-tag {
    padding-bottom: 0.6em;
  }
}
@media (max-width: 767px) {
  .hero-title {
    line-height: 1.02;
  }
  .hero-title-line {
    gap: 0.45rem;
  }
  .hero-title-line-offset {
    padding-left: 0;
  }
  .hero-title-tag {
    font-size: 0.28em;
    letter-spacing: 0.22em;
    padding-bottom: 0.58em;
  }
  .hero-desc {
    max-width: 100%;
  }
  .hero-feature-band { flex-direction: column; }
  .hfb-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .hfb-item:last-child { border-bottom: none; }
}

/* ══════════════════════════════════════════
   SECTION ORTAK
══════════════════════════════════════════ */
.section-header-modern { margin-bottom: 3rem; }
.section-chip {
  display: inline-flex; align-items: center;
  background: #fff0f1; color: #c1121f;
  font-size: 0.78rem; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  padding: 0.35rem 1rem; border-radius: 999px;
  border: 1px solid rgba(193,18,31,0.2);
  margin-bottom: 0.75rem;
}
.section-title-lg {
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 700; color: #1a1a1a; line-height: 1.2;
  margin-bottom: 0.75rem;
}
.section-title-lg strong { color: #c1121f; font-weight: 800; }
.section-subtitle { color: #666; font-size: 1rem; line-height: 1.6; max-width: 560px; margin: 0 auto; }

/* ══════════════════════════════════════════
   HİZMET GRID
══════════════════════════════════════════ */
.services-grid-section { padding: 5rem 0 3rem; background: #f8f9fa; }

/* Service Tabs */
.service-tabs {
  display: flex; flex-wrap: wrap; gap: 0.5rem;
  justify-content: center; margin-bottom: 2.5rem;
}
.stab {
  display: inline-flex; align-items: center;
  padding: 0.5rem 1.2rem; border-radius: 999px;
  border: 1.5px solid #e0e0e0; background: white;
  color: #555; font-size: 0.85rem; font-weight: 500;
  cursor: pointer; transition: all 0.2s;
}
.stab:hover { border-color: #c1121f; color: #c1121f; }
.stab.active { background: #c1121f; border-color: #c1121f; color: white; }

/* Service Detail Panel */
.service-detail-panel {
  background: white; border-radius: 20px;
  border: 1.5px solid #ececec; overflow: hidden;
  box-shadow: 0 8px 40px rgba(0,0,0,0.06);
  margin-bottom: 1rem;
}
.sdp-left {
  padding: 3rem 2.5rem;
  border-right: 1px solid #f0f0f0;
  height: 100%; display: flex; flex-direction: column;
}
.sdp-icon-wrap {
  width: 64px; height: 64px; border-radius: 16px;
  background: #fff0f1; display: flex; align-items: center;
  justify-content: center; margin-bottom: 1.5rem;
}
.sdp-icon-wrap i { color: #c1121f; font-size: 1.8rem; }
.sdp-title { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; margin-bottom: 0.4rem; }
.sdp-sub { color: #c1121f; font-size: 0.9rem; font-weight: 600; margin-bottom: 1rem; }
.sdp-desc { color: #555; line-height: 1.7; margin-bottom: 2rem; flex: 1; }
.sdp-cta {
  display: inline-flex; align-items: center;
  color: #c1121f; font-weight: 700; font-size: 0.92rem;
  text-decoration: none; transition: gap 0.2s;
}
.sdp-cta:hover { color: #a00f1a; }

.sdp-right {
  padding: 3rem 2.5rem;
  background: #fafafa; height: 100%;
}
.sdp-feat-title { color: #1a1a1a; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 1.5rem; }
.sdp-features { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.9rem; }
.sdp-features li { display: flex; align-items: center; gap: 1rem; }
.sdp-feat-num {
  width: 32px; height: 32px; border-radius: 8px;
  background: #fff0f1; color: #c1121f; font-size: 0.75rem;
  font-weight: 700; display: flex; align-items: center;
  justify-content: center; flex-shrink: 0;
}
.sdp-features li span:last-child { color: #444; font-size: 0.92rem; }

/* Transition */
.fade-slide-enter-active,
.fade-slide-leave-active { transition: all 0.3s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateY(12px); }
.fade-slide-leave-to { opacity: 0; transform: translateY(-8px); }

/* Service Mini Cards */
.service-mini-card {
  display: flex; align-items: center; gap: 1rem;
  background: white; border-radius: 14px;
  border: 1.5px solid #ececec; padding: 1.25rem 1.5rem;
  cursor: pointer; transition: all 0.2s;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}
.service-mini-card:hover,
.service-mini-card.active {
  border-color: #c1121f;
  box-shadow: 0 6px 24px rgba(193,18,31,0.12);
  transform: translateY(-3px);
}
.service-mini-card.active .smc-icon { background: #c1121f; }
.service-mini-card.active .smc-icon i { color: white; }
.service-mini-card.active .smc-arrow { color: #c1121f; }
.smc-icon {
  width: 46px; height: 46px; border-radius: 12px;
  background: #fff0f1; display: flex; align-items: center;
  justify-content: center; flex-shrink: 0; transition: background 0.2s;
}
.smc-icon i { color: #c1121f; font-size: 1.2rem; transition: color 0.2s; }
.smc-body { flex: 1; }
.smc-title { font-size: 0.95rem; font-weight: 600; color: #1a1a1a; margin: 0 0 0.2rem; }
.smc-sub { font-size: 0.8rem; color: #888; margin: 0; }
.smc-arrow { color: #ccc; font-size: 1.2rem; transition: color 0.2s; }

/* ══════════════════════════════════════════
   SÜREÇ
══════════════════════════════════════════ */
.process-section {
  padding: 5rem 0;
  background:
    radial-gradient(circle at top left, rgba(193,18,31,0.06) 0%, transparent 24%),
    linear-gradient(180deg, #fafbfc 0%, #ffffff 100%);
  overflow: hidden;
}
.process-shell {
  position: relative;
  margin-top: 2rem;
  padding: clamp(1.6rem, 3vw, 2.4rem);
  border-radius: 32px;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcfd 100%);
  border: 1px solid #eceff4;
  box-shadow: 0 24px 60px rgba(15,20,27,0.08);
  overflow: hidden;
}
.process-shell::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at top left, rgba(193,18,31,0.08) 0%, transparent 26%),
    linear-gradient(135deg, transparent 58%, rgba(193,18,31,0.04) 100%);
  pointer-events: none;
}
.process-shell::after {
  content: '';
  position: absolute;
  top: 0;
  left: 2rem;
  right: 2rem;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(193,18,31,0.9), rgba(255,109,117,0.18));
}
.process-track {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}
.process-track::before {
  content: '';
  position: absolute;
  left: 7%;
  right: 7%;
  top: 36px;
  height: 2px;
  background: linear-gradient(90deg, rgba(193,18,31,0.08), rgba(193,18,31,0.35), rgba(193,18,31,0.08));
}
.process-step-modern {
  position: relative;
  padding-top: 4.1rem;
}
.process-step-modern:nth-child(even) {
  margin-top: 3rem;
}
.step-node {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 74px;
  height: 74px;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff 0%, #fff4f5 100%);
  border: 1px solid rgba(193,18,31,0.14);
  box-shadow: 0 16px 36px rgba(15,20,27,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}
.step-node-num {
  width: 48px;
  height: 48px;
  border-radius: 18px;
  background: linear-gradient(135deg, #c1121f, #8b0000);
  color: white;
  font-size: 0.98rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 24px rgba(193,18,31,0.28);
}
.process-card-modern {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 250px;
  padding: 1.35rem 1.15rem 1.1rem;
  border-radius: 24px;
  background: #ffffff;
  border: 1px solid #eceff4;
  box-shadow: 0 14px 34px rgba(15,20,27,0.06);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.process-card-modern::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 4px;
  background: linear-gradient(90deg, #c1121f, #ff6d75);
}
.process-step-modern:hover .process-card-modern {
  transform: translateY(-8px);
  border-color: rgba(193,18,31,0.18);
  box-shadow: 0 22px 44px rgba(15,20,27,0.1);
}
.step-card-top {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 1rem;
}
.step-phase {
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 0.72rem;
  border-radius: 999px;
  background: #fff0f1;
  color: #c1121f;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.step-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: linear-gradient(135deg, #fff0f1, #ffe6e8);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  box-shadow: inset 0 0 0 1px rgba(193,18,31,0.08);
}
.step-icon-wrap i {
  color: #c1121f;
  font-size: 1.3rem;
}
.step-title {
  font-size: 1.04rem;
  font-weight: 800;
  color: #161b22;
  margin: 0 0 0.5rem;
}
.step-desc {
  font-size: 0.9rem;
  color: #616977;
  line-height: 1.7;
  margin: 0;
  flex: 1;
}
.step-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding-top: 0.85rem;
  margin-top: 1rem;
  border-top: 1px solid #f0f2f6;
  color: #7b8491;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.step-card-foot i {
  color: #c1121f;
  font-size: 0.95rem;
}
@media (max-width: 1199px) {
  .process-track {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .process-track::before {
    display: none;
  }
  .process-step-modern:nth-child(even) {
    margin-top: 0;
  }
}
@media (max-width: 991px) {
  .process-track {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .process-shell {
    padding: 1.25rem;
    border-radius: 24px;
  }
  .process-shell::after {
    left: 1.25rem;
    right: 1.25rem;
  }
  .process-track {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }
  .process-step-modern {
    padding-top: 3.8rem;
  }
  .process-card-modern {
    min-height: auto;
  }
}

/* ══════════════════════════════════════════
   AVANTAJLAR
══════════════════════════════════════════ */
.advantages-section { padding: 5rem 0; background: #f8f9fa; }
.advantage-card-v2 {
  background: white; border-radius: 16px;
  border: 1.5px solid #ececec; padding: 2rem;
  height: 100%; position: relative; overflow: hidden;
  transition: all 0.25s;
  box-shadow: 0 2px 16px rgba(0,0,0,0.04);
}
.advantage-card-v2::before {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(135deg, transparent 60%, rgba(193,18,31,0.04) 100%);
  pointer-events: none;
}
.advantage-card-v2:hover {
  border-color: #c1121f;
  box-shadow: 0 10px 30px rgba(193,18,31,0.12);
  transform: translateY(-5px);
}
.adv-num {
  position: absolute; top: 1.25rem; right: 1.5rem;
  font-size: 2.5rem; font-weight: 900; color: #f5f5f5;
  line-height: 1; user-select: none;
}
.adv-icon-v2 {
  width: 52px; height: 52px; border-radius: 14px;
  background: #fff0f1; display: flex; align-items: center;
  justify-content: center; margin-bottom: 1.25rem;
}
.adv-icon-v2 i { color: #c1121f; font-size: 1.4rem; }
.adv-title { font-size: 1rem; font-weight: 700; color: #1a1a1a; margin-bottom: 0.5rem; }
.adv-desc { color: #666; font-size: 0.88rem; line-height: 1.6; margin: 0; }

/* ══════════════════════════════════════════
   REFERANS BAND
══════════════════════════════════════════ */
.ref-band {
  background: white;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
  padding: 2rem 0;
}
.ref-label {
  text-align: center; font-size: 0.75rem; font-weight: 700;
  color: #aaa; letter-spacing: 1.5px; text-transform: uppercase;
  margin-bottom: 1.25rem;
}
.ref-logos {
  display: flex; flex-wrap: wrap; gap: 0.75rem;
  justify-content: center; align-items: center;
}
.ref-logo-item {
  display: inline-flex; align-items: center;
  background: #f8f8f8; border: 1px solid #ececec;
  border-radius: 999px; padding: 0.4rem 1rem;
  font-size: 0.82rem; font-weight: 600; color: #555;
}
.ref-logo-item i { color: #c1121f; }

/* ══════════════════════════════════════════
   CTA BAND
══════════════════════════════════════════ */
.cta-band-v2 {
  position: relative; padding: 7rem 0; overflow: hidden;
}
.cta-photo-bg {
  position: absolute; inset: 0;
  background: url('/customs-bg.jpg') center/cover no-repeat;
}

.cta-inner-v2 { position: relative; z-index: 2; }
.cta-eyebrow {
  color: rgba(255,255,255,0.55); font-size: 0.8rem;
  font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  margin-bottom: 0.75rem;
}
.cta-title-v2 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800; color: white; line-height: 1.25;
  margin-bottom: 1rem;
}
.cta-title-v2 span { color: #ff6b7a; }
.cta-body { color: rgba(255,255,255,0.65); font-size: 1rem; line-height: 1.7; max-width: 500px; }
.cta-actions-v2 { display: flex; flex-direction: column; gap: 0.75rem; align-items: flex-end; }
@media (max-width: 991px) { .cta-actions-v2 { align-items: flex-start; } }
.btn-cta-main {
  display: inline-flex; align-items: center;
  padding: 1rem 2rem; border-radius: 12px;
  background: #c1121f; color: white; font-weight: 700;
  font-size: 1rem; text-decoration: none;
  box-shadow: 0 6px 24px rgba(193,18,31,0.5);
  transition: all 0.25s;
}
.btn-cta-main:hover { background: #a00f1a; transform: translateY(-2px); color: white; }
.btn-cta-phone {
  display: inline-flex; align-items: center;
  padding: 0.85rem 1.75rem; border-radius: 12px;
  background: rgba(255,255,255,0.08); color: white;
  font-weight: 600; font-size: 0.95rem; text-decoration: none;
  border: 1.5px solid rgba(255,255,255,0.2);
  transition: all 0.25s;
}
.btn-cta-phone:hover { background: rgba(255,255,255,0.15); border-color: rgba(255,255,255,0.4); color: white; }
</style>
