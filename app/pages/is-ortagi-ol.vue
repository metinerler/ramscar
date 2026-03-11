<template>
  <div class="partner-page">
    <section class="partner-hero">
      <div class="container partner-hero-content">
        <div class="partner-hero-copy">
          <span class="partner-kicker">
            <i class="bi bi-people-fill"></i>
            Kanal Geliştirme
          </span>

          <h1 v-html="pageData?.heroTitle || 'RAMSCAR ile <span>güçlü bir iş ortaklığı</span> kurun'"></h1>

          <p>{{ pageData?.heroSubtitle || 'Distribütörlük, bayilik, düzenli toptan alım ve özel marka iş birlikleri için RAMSCAR üretim altyapısını ticari gücünüze bağlayın.' }}</p>

          <div class="partner-hero-actions">
            <Button to="/iletisim" variant="secondary" left-icon="bi bi-envelope-paper-fill" label="Başvuru Gönderin" />
            <Button to="/hizmetler" variant="primary" left-icon="bi bi-grid-3x3-gap-fill" label="Hizmetleri İnceleyin" />
          </div>
        </div>

        <div class="partner-hero-panel">
          <div class="partner-panel-card">
            <div class="partner-panel-top">
              <span>İş Birliği Modeli</span>
              <strong>B2B</strong>
            </div>

            <div class="partner-panel-metrics">
              <article v-for="item in heroStats" :key="item.label" class="partner-metric">
                <strong>{{ item.value }}</strong>
                <span>{{ item.label }}</span>
              </article>
            </div>

            <div class="partner-panel-tags">
              <span v-for="tag in heroTags" :key="tag">{{ tag }}</span>
            </div>

            <div class="partner-panel-foot">
              <span>Başvuru ve model görüşmesi</span>
              <i class="bi bi-arrow-up-right"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="partner-models">
      <div class="container">
        <div class="section-head center">
          <span class="section-chip">
            <i class="bi bi-diagram-3-fill"></i>
            Çalışma Modelleri
          </span>
          <h2>Size uygun iş ortaklığı <strong>yapısını birlikte kuruyoruz</strong></h2>
          <p>
            Tek seferlik tedarikten bölgesel temsiliyete kadar farklı ticari modeller için
            esnek yapı sunuyoruz.
          </p>
        </div>

        <div class="row g-4">
          <div v-for="model in partnerModels" :key="model.title" class="col-lg-3 col-md-6">
            <article class="partner-model-card">
              <div class="partner-model-icon">
                <i :class="`bi ${model.icon}`"></i>
              </div>
              <h3>{{ model.title }}</h3>
              <p>{{ model.description }}</p>
              <span class="partner-model-note">{{ model.note }}</span>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="partner-advantages">
      <div class="container">
        <div class="partner-advantages-shell">
          <div class="partner-advantages-copy">
            <span class="section-chip">
              <i class="bi bi-stars"></i>
              Neden RAMSCAR
            </span>
            <h2>Satın alma değil, <strong>sürdürülebilir kanal ortaklığı</strong></h2>
            <p>
              Ürün kalitesi, stok devamlılığı ve teknik eşleştirme desteğini aynı ticari
              yapı içinde topluyoruz.
            </p>
          </div>

          <div class="partner-adv-grid">
            <article v-for="advantage in advantages" :key="advantage.title" class="partner-adv-card">
              <i :class="`bi ${advantage.icon}`"></i>
              <h3>{{ advantage.title }}</h3>
              <p>{{ advantage.description }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="partner-process">
      <div class="container">
        <div class="section-head center">
          <span class="section-chip">
            <i class="bi bi-arrow-repeat"></i>
            Başvuru Süreci
          </span>
          <h2>İlk temastan ticari kuruluma kadar <strong>net bir akış</strong></h2>
          <p>
            Başvuruları yalnızca form toplamak için değil, doğru ticari modeli kurmak için
            değerlendiriyoruz.
          </p>
        </div>

        <div class="partner-process-grid">
          <article v-for="(step, index) in steps" :key="step.title" class="partner-step-card">
            <div class="partner-step-top">
              <span class="partner-step-num">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="partner-step-phase">{{ step.phase }}</span>
            </div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
            <span class="partner-step-note">{{ step.note }}</span>
          </article>
        </div>
      </div>
    </section>

    <section class="partner-fit">
      <div class="container">
        <div class="row g-4 align-items-stretch">
          <div class="col-lg-6">
            <div class="partner-fit-card partner-fit-card-dark">
              <span class="partner-fit-kicker">Kimler için uygun</span>
              <h2>Uygun iş ortakları</h2>
              <div class="partner-fit-list">
                <article v-for="item in fitFor" :key="item.title" class="partner-fit-item">
                  <i :class="`bi ${item.icon}`"></i>
                  <div>
                    <h3>{{ item.title }}</h3>
                    <p>{{ item.description }}</p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="partner-fit-card">
              <span class="partner-fit-kicker">Başvuru için hazırlık</span>
              <h2>İlk görüşmede faydalı bilgiler</h2>
              <ul class="partner-check-list">
                <li v-for="item in requirements" :key="item">
                  <i class="bi bi-check2-circle"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="partner-cta">
      <div class="container">
        <div class="partner-cta-shell">
          <div>
            <span class="partner-cta-chip">Yeni İş Birliği</span>
            <h2>Markanızı daha güçlü bir tedarik yapısına bağlayın.</h2>
            <p>
              Bölge, ürün grubu ve hedef hacminizi paylaşın; size uygun iş ortaklığı modelini
              birlikte netleştirelim.
            </p>
          </div>

          <div class="partner-cta-actions">
            <NuxtLink to="/iletisim" class="partner-cta-primary">
              Başvuru Formuna Git
            </NuxtLink>
            <NuxtLink to="/yardim" class="partner-cta-secondary">
              Sık Sorulanları Gör
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const apiBase = config.public.apiBase

const { data: pageData } = await useAsyncData('is-ortagi-ol', () =>
  $fetch<any>(`${apiBase}/pages/slug/is-ortagi-ol`)
)

const content = computed(() => pageData.value?.content || {})

useHead({
  title: pageData.value?.title ? `${pageData.value.title} | RAMSCAR` : 'İş Ortağı Ol | RAMSCAR',
  meta: [
    {
      name: 'description',
      content: pageData.value?.description || 'Distribütörlük, bayilik, toptan alım ve özel marka çözümleri için RAMSCAR iş ortaklığı sayfası.',
    },
  ],
})

const heroStats = computed(() => content.value.heroStats || [])
const heroTags = computed(() => content.value.heroTags || [])
const partnerModels = computed(() => content.value.partnerModels || [])
const advantages = computed(() => content.value.advantages || [])
const steps = computed(() => content.value.steps || [])
const fitFor = computed(() => content.value.fitFor || [])
const requirements = computed(() => content.value.requirements || [])
</script>

<style scoped>
.partner-page {
  background:
    radial-gradient(circle at top left, rgba(193, 18, 31, 0.06), transparent 26%),
    linear-gradient(180deg, #f6f7fb 0%, #ffffff 22%, #ffffff 100%);
}

.partner-hero {
  position: relative;
  overflow: hidden;
  background: #12161d;
}

.partner-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(110deg, rgba(10, 12, 16, 0.88) 0%, rgba(10, 12, 16, 0.66) 42%, rgba(193, 18, 31, 0.32) 100%),
    url('/g1.jpg') center center / cover no-repeat;
  transform: scale(1.03);
}

.partner-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.08), transparent 18%),
    radial-gradient(circle at 80% 75%, rgba(193, 18, 31, 0.24), transparent 24%);
}

.partner-hero-content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(280px, 420px);
  gap: 1rem;
  align-items: center;
  min-height: clamp(120px, 16vh, 150px);
  padding: clamp(4.55rem, 4.5vw, 4.7rem) 0 0.45rem;
}

.partner-hero-copy {
  max-width: 720px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-self: center;
}

.partner-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.42rem 0.82rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.55rem;
}

.partner-hero-copy h1 {
  max-width: 11ch;
  margin: 0 0 0.45rem;
  color: #fff;
  font-size: clamp(1.8rem, 3.3vw, 3rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.06em;
  text-wrap: balance;
  text-shadow: 0 16px 34px rgba(0, 0, 0, 0.28);
}

.partner-hero-copy h1 span {
  color: #ffffff;
  position: relative;
  display: inline;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  padding: 0 0.08em;
  background: linear-gradient(90deg, rgba(215, 25, 32, 0.95), rgba(255, 108, 116, 0.68));
}

.partner-hero-copy p {
  max-width: 54ch;
  margin: 0 0 0.7rem;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.86rem;
  line-height: 1.5;
  text-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
}

.partner-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.partner-hero-panel {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.partner-panel-card {
  width: min(100%, 360px);
  border-radius: 22px;
  padding: 0.78rem;
  background: rgba(12, 16, 21, 0.58);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(18px);
}

.partner-panel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.65rem;
}

.partner-panel-top span {
  color: rgba(255, 255, 255, 0.66);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.partner-panel-top strong {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 64px;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font-size: 0.76rem;
}

.partner-panel-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
  margin-bottom: 0.6rem;
}

.partner-metric {
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  padding: 0.56rem 0.5rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.partner-metric strong {
  color: #fff;
  font-size: 0.88rem;
  font-weight: 800;
}

.partner-metric span {
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.62rem;
  line-height: 1.3;
}

.partner-panel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.partner-panel-tags span {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.52rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.64rem;
}

.partner-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.55rem;
  padding-top: 0.55rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.68rem;
  font-weight: 700;
}

.partner-panel-foot i {
  color: #ff7f86;
  font-size: 0.82rem;
}

.partner-models,
.partner-advantages,
.partner-process,
.partner-fit {
  padding: clamp(3.4rem, 7vw, 5.6rem) 0;
}

.section-head {
  margin-bottom: 2.4rem;
}

.section-head.center {
  text-align: center;
}

.section-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.92rem;
  margin-bottom: 0.9rem;
  border-radius: 999px;
  background: #fff0f1;
  color: #c1121f;
  border: 1px solid rgba(193, 18, 31, 0.14);
  font-size: 0.76rem;
  font-weight: 800;
}

.section-head h2 {
  margin-bottom: 0.7rem;
  color: #111827;
  font-size: clamp(1.8rem, 3vw, 3rem);
  font-weight: 860;
  line-height: 1.02;
  letter-spacing: -0.045em;
}

.section-head h2 strong {
  color: #c1121f;
}

.section-head p {
  max-width: 62ch;
  margin: 0 auto;
  color: #667085;
  line-height: 1.7;
}

.partner-model-card {
  height: 100%;
  padding: 1.4rem;
  border-radius: 24px;
  border: 1px solid #e9edf3;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcfe 100%);
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.05);
}

.partner-model-icon,
.partner-adv-card i {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: #fff1f3;
  color: #c1121f;
  font-size: 1.1rem;
}

.partner-model-card h3,
.partner-adv-card h3,
.partner-step-card h3,
.partner-fit-card h2 {
  margin: 0.9rem 0 0.5rem;
  color: #101828;
  font-size: 1.1rem;
  font-weight: 800;
}

.partner-model-card p,
.partner-adv-card p,
.partner-step-card p,
.partner-fit-item p {
  margin-bottom: 0;
  color: #667085;
  line-height: 1.65;
}

.partner-model-note {
  display: inline-flex;
  margin-top: 0.9rem;
  color: #c1121f;
  font-size: 0.78rem;
  font-weight: 800;
}

.partner-advantages-shell {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: 1.1rem;
  padding: 1.2rem;
  border-radius: 32px;
  background: linear-gradient(135deg, #ffffff 0%, #f7f8fb 100%);
  border: 1px solid #ebeef4;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.06);
}

.partner-advantages-copy {
  padding: 1rem;
}

.partner-adv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.partner-adv-card {
  padding: 1.2rem;
  border-radius: 24px;
  background: #fff;
  border: 1px solid #eceff4;
}

.partner-adv-card h3 {
  margin-top: 1rem;
}

.partner-process-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.partner-step-card {
  padding: 1.2rem;
  border-radius: 24px;
  background: linear-gradient(180deg, #fff 0%, #fbfbfd 100%);
  border: 1px solid #eceff4;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.04);
}

.partner-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
}

.partner-step-num {
  color: #c1121f;
  font-size: 1.1rem;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.partner-step-phase,
.partner-fit-kicker {
  color: #8d97a7;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.partner-step-note {
  display: inline-flex;
  margin-top: 0.85rem;
  color: #101828;
  font-size: 0.78rem;
  font-weight: 800;
}

.partner-fit-card {
  height: 100%;
  padding: 1.5rem;
  border-radius: 28px;
  background: #fff;
  border: 1px solid #eceff4;
  box-shadow: 0 18px 34px rgba(15, 23, 42, 0.05);
}

.partner-fit-card-dark {
  background: linear-gradient(135deg, #171c24 0%, #12161d 55%, #5a1017 140%);
  border-color: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.partner-fit-card-dark .partner-fit-kicker,
.partner-fit-card-dark h2,
.partner-fit-card-dark .partner-fit-item h3 {
  color: #fff;
}

.partner-fit-card-dark .partner-fit-item p {
  color: rgba(255, 255, 255, 0.72);
}

.partner-fit-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  margin-top: 1rem;
}

.partner-fit-item {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
  padding: 0.95rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.partner-fit-item:first-child {
  border-top: none;
  padding-top: 0.2rem;
}

.partner-fit-item i {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.08);
  color: #ff7f86;
  font-size: 1rem;
}

.partner-fit-item h3 {
  margin: 0 0 0.28rem;
  font-size: 1rem;
  font-weight: 800;
}

.partner-check-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.partner-check-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #eef2f6;
}

.partner-check-list i {
  color: #c1121f;
  font-size: 1rem;
  margin-top: 0.05rem;
}

.partner-check-list span {
  color: #475467;
  line-height: 1.55;
}

.partner-cta {
  padding: 0 0 clamp(3.4rem, 7vw, 5.6rem);
}

.partner-cta-shell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.2rem;
  padding: clamp(1.4rem, 3vw, 2rem);
  border-radius: 30px;
  background: linear-gradient(135deg, #151a22 0%, #10141b 45%, #5a1017 130%);
  box-shadow: 0 24px 50px rgba(15, 20, 27, 0.16);
}

.partner-cta-chip {
  display: inline-flex;
  margin-bottom: 0.75rem;
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.74rem;
  font-weight: 800;
}

.partner-cta-shell h2 {
  margin-bottom: 0.55rem;
  color: #fff;
  font-size: clamp(1.6rem, 2.5vw, 2.6rem);
  font-weight: 860;
  line-height: 1.02;
  letter-spacing: -0.04em;
}

.partner-cta-shell p {
  max-width: 56ch;
  margin-bottom: 0;
  color: rgba(255, 255, 255, 0.74);
}

.partner-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.partner-cta-primary,
.partner-cta-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 1.2rem;
  border-radius: 14px;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
}

.partner-cta-primary {
  background: #fff;
  color: #101828;
}

.partner-cta-secondary {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
}

@media (max-width: 1199px) {
  .partner-process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 991px) {
  .partner-hero-content,
  .partner-advantages-shell,
  .partner-cta-shell {
    grid-template-columns: 1fr;
    flex-direction: column;
    align-items: stretch;
  }

  .partner-hero-panel {
    justify-content: flex-start;
  }

  .partner-adv-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 767px) {
  .partner-hero-content {
    min-height: auto;
    padding-top: 5rem;
    padding-bottom: 0.55rem;
  }

  .partner-hero-copy h1 {
    font-size: 1.95rem;
  }

  .partner-panel-metrics,
  .partner-adv-grid,
  .partner-process-grid {
    grid-template-columns: 1fr;
  }

  .partner-hero-actions :deep(.btn-custom),
  .partner-cta-primary,
  .partner-cta-secondary {
    width: 100%;
  }
}
</style>
