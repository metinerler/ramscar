<template>
  <footer class="site-footer">
    <div class="container footer-shell">
      <!-- <div class="footer-promo"> -->
        <!-- <div class="footer-promo-photo"></div> -->

        <!-- <div class="footer-promo-grid"> -->
          <!-- <div class="footer-promo-copy">
            <span class="footer-promo-badge">
              <span class="footer-promo-badge-dot"></span>
              {{ t('footer.badge') }}
            </span>

            <h2 class="footer-promo-title">
              {{ t('footer.titleA') }}
              <span>{{ t('footer.titleB') }}</span>
            </h2>

            <p class="footer-promo-text">
              {{ t('footer.text') }}
            </p>

            
          </div> -->

          <!-- <div class="footer-promo-stage">
            <img src="/brand-logos/12.png" alt="B2B Çözümleri" class="promo-direct-image">
          </div> -->

          <!--
          <div class="footer-promo-access">
            <NuxtLink to="/listem" class="promo-access-card">
              <span class="promo-access-icon"><i class="bi bi-display"></i></span>
              <span class="promo-access-body">
                <small>{{ t('footer.actionWeb') }}</small>
                <strong>{{ t('footer.actionWebCta') }}</strong>
              </span>
            </NuxtLink>

            <NuxtLink to="/yardim" class="promo-access-card">
              <span class="promo-access-icon"><i class="bi bi-phone"></i></span>
              <span class="promo-access-body">
                <small>{{ t('footer.actionMobile') }}</small>
                <strong>{{ t('footer.actionMobileCta') }}</strong>
              </span>
            </NuxtLink>
          </div>
          -->
        <!-- </div> -->
      <!-- </div> -->

      <div class="footer-main">
        <div class="footer-main-grid">
          <div class="footer-brand-block">
            <NuxtLink to="/" class="footer-logo-link">
              <img src="/ramscarlogo.png" alt="RAMSCAR" class="footer-logo">
            </NuxtLink>

            <div class="footer-brand-copy">
              <p class="footer-tagline">
                RAMS PART FİLTRE OTOMOTİV
                <br>
                SANAYİ VE TİCARET LİMİTED ŞİRKETİ
              </p>

              <p class="footer-desc">
                {{ t('footer.brandDesc') }}
              </p>
            </div>

            
          </div>

          <div class="footer-link-stack">
            <div class="footer-link-grid">
              <div
                v-for="column in footerColumns"
                :key="column.title"
                class="footer-column"
              >
                <h6 class="footer-heading">{{ column.title }}</h6>
                <ul class="footer-links">
                  <li v-for="link in column.links" :key="link.label">
                    <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
                  </li>
                </ul>
              </div>
            </div>


            <div class="footer-link-grid footer-link-grid-secondary">
              <div
                v-for="column in footerSecondaryColumns"
                :key="column.title"
                class="footer-column"
              >
                <h6 class="footer-heading">{{ column.title }}</h6>
                <ul class="footer-links">
                  <li v-for="link in column.links" :key="link.label">
                    <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <aside class="footer-support-card">
            <span class="footer-support-kicker">{{ t('footer.supportKicker') }}</span>
            <h6 class="footer-support-title">
              {{ t('footer.supportTitle') }}
            </h6>
            <p class="footer-support-text">
              {{ t('footer.supportText') }}
            </p>

            <Button to="/yardim" variant="primary" block :label="t('footer.supportButton')" />

            <div class="footer-support-divider"><span>{{ t('footer.or') }}</span></div>

            <a :href="`tel:${footerPhone}`" class="footer-support-phone">
              {{ footerPhone }}
            </a>
            <a :href="`mailto:${footerEmail}`" class="footer-support-mail">
              {{ footerEmail }}
            </a>
          </aside>
        </div>

      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p class="footer-copyright">
          © {{ currentYear }} RamsCar - {{ t('footer.copyright') }} | Bu Web sitesi
          <a
            href="https://agustasoft.com"
            target="_blank"
            rel="noopener"
            class="footer-dev-link"
          >
            <img
              src="/abslogo.png"
              alt="AgustaSoft Yazılım Çözümleri"
              class="footer-dev-logo"
            >
          </a> {{ t('footer.builtBy') }}
        </p>

        <div class="footer-locale-switcher">
          <select 
            class="footer-locale-dropdown" 
            :value="locale" 
            @change="setLocale(($event.target as HTMLSelectElement).value as 'tr' | 'en')"
          >
            <option value="tr">{{ t('lang.tr') }}</option>
            <option value="en">{{ t('lang.en') }}</option>
          </select>
        </div>

        <div class="footer-socials">
          <a href="#" class="footer-social-link" aria-label="Instagram">
            <i class="bi bi-instagram"></i>
          </a>
          <a href="#" class="footer-social-link" aria-label="LinkedIn">
            <i class="bi bi-linkedin"></i>
          </a>
          <a href="#" class="footer-social-link" aria-label="Youtube">
            <i class="bi bi-youtube"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { locale, t, setLocale, initLocale } = useSiteI18n()
const { get: getSetting } = useSiteSettings()
const currentYear = new Date().getFullYear()
const promoMetrics = computed(() => t<any[]>('footer.promoMetrics'))
const productFamilies = computed(() => t<string[]>('footer.families'))
const footerColumns = computed(() => t<any[]>('footer.columns'))
const footerSecondaryColumns = computed(() => t<any[]>('footer.secondaryColumns'))
const footerPhone = computed(() => getSetting('phone1', '+90 212 000 00 00'))
const footerEmail = computed(() => getSetting('email1', 'bilgi@ramscar.com.tr'))

onMounted(() => {
  initLocale()
})
</script>

<style scoped>
.site-footer {
  background-color: #ffffff;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px),
    repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(0, 0, 0, 0.03) 49px, rgba(0, 0, 0, 0.03) 50px);
  background-size: 50px 50px;
  border-top: 1px solid #e7ebf0;
}

.footer-shell {
  padding-top: clamp(1.6rem, 3vw, 2.6rem);
}

.footer-promo {
  position: relative;
  overflow: visible;
  border-radius: 34px;
  padding: clamp(0.52rem, 1.08vw, 0.8rem);
  margin-bottom: 1.2rem;
  margin-top: clamp(4.8rem, 7vw, 6rem);
  background-color: #ffffff;
  background-image: 
    repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(193, 18, 31, 0.1) 49px, rgba(193, 18, 31, 0.1) 50px),
    repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(193, 18, 31, 0.1) 49px, rgba(193, 18, 31, 0.1) 50px);
  background-size: 50px 50px;
  box-shadow:
    0 34px 58px rgba(0, 0, 0, 0.08),
    0 3px 0 rgba(255, 255, 255, 0.5) inset,
    inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}

.footer-promo::before,
.footer-promo::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(255, 255, 255, 0.12);
  pointer-events: none;
}

.footer-promo::before {
  width: 260px;
  height: 260px;
  top: -110px;
  left: -100px;
}

.footer-promo::after {
  width: 300px;
  height: 300px;
  right: -120px;
  bottom: -150px;
}

/*
.footer-promo-photo {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80%;
  background:
    radial-gradient(circle at 18% 24%, rgba(255, 255, 255, 0.07), transparent 20%),
    radial-gradient(circle at 88% 82%, rgba(255, 255, 255, 0.08), transparent 18%);
}

.footer-promo-photo::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.07) 0.8px, transparent 0.8px);
  background-size: 3px 3px;
  opacity: 0.25;
}
*/

.footer-promo-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(500px, 1.5fr);
  gap: 1.25rem;
  align-items: start;
}

.footer-promo-copy {
  max-width: 500px;
  padding-left: 1.2rem;
}

.footer-promo-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  background: rgba(193, 18, 31, 0.08);
  border: 1px solid rgba(193, 18, 31, 0.2);
  color: #c1121f;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.footer-promo-badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #d71920;
  box-shadow: 0 0 0 4px rgba(215, 25, 32, 0.18);
}

.footer-promo-title {
  color: #1a1a1a;
  font-size: clamp(2rem, 3.2vw, 3.1rem);
  font-weight: 820;
  line-height: 0.98;
  letter-spacing: -0.045em;
  margin: 0 0 0.85rem;
  max-width: 10ch;
  text-wrap: balance;
}

.footer-promo-title span {
  color: #c1121f;
}

.footer-promo-text {
  color: #555555;
  font-size: 0.96rem;
  line-height: 1.6;
  max-width: 42ch;
  margin: 0;
}

.footer-promo-trust {
  margin-top: 1rem;
  display: flex;
  flex-wrap: nowrap;
  gap: 0.6rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.footer-promo-trust::-webkit-scrollbar {
  display: none;
}

.footer-promo-trust-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.62rem;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.04);
  color: #333333;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.footer-promo-trust-item i {
  color: #c1121f;
  font-size: 0.8rem;
}

.footer-promo-stage {
  position: relative;
  min-height: 120px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  isolation: isolate;
}

.promo-direct-image {
  width: 79%;
  max-width: 900px;
  height: 340px;
  object-fit: cover;
  object-position: center center;
  transform: translateY(-32%);
  display: block;
  filter: drop-shadow(0 10px 28px rgba(0, 0, 0, 0.22));
  border-radius: 12px;
  transition: transform 0.3s ease, filter 0.3s ease;
}

.promo-direct-image:hover {
  transform: translateY(-34%);
  filter: drop-shadow(0 14px 36px rgba(0, 0, 0, 0.28));
}

.promo-stage-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(20px);
  opacity: 0.8;
  pointer-events: none;
}

.promo-stage-orb-left {
  left: 8%;
  top: 10%;
  width: 130px;
  height: 130px;
  background: rgba(173, 203, 255, 0.36);
}

.promo-stage-orb-right {
  right: 2%;
  bottom: 6%;
  width: 180px;
  height: 180px;
  background: rgba(13, 25, 61, 0.5);
}

.promo-device-stack {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: min(100%, 430px);
  height: 100%;
  transform: translateY(-40%);
  transform-origin: top center;
}

.promo-real-phone {
  position: absolute;
  width: 188px;
  aspect-ratio: 9 / 19;
  padding: 8px;
  border-radius: 36px;
  background: linear-gradient(150deg, #4a4f58 0%, #191e27 40%, #090d14 100%);
  box-shadow:
    0 20px 42px rgba(13, 24, 55, 0.36),
    inset 0 1px 1px rgba(255, 255, 255, 0.22),
    0 0 0 1px rgba(255, 255, 255, 0.12);
  transition: transform 0.35s ease;
}

.promo-real-phone-shell {
  position: relative;
  height: 100%;
  border-radius: 29px;
  overflow: hidden;
  background: #0f1522;
}

.promo-real-phone-shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.promo-real-phone-vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(14, 20, 32, 0.16) 0%, rgba(8, 12, 21, 0.5) 100%),
    linear-gradient(120deg, rgba(255, 255, 255, 0.24) 4%, rgba(255, 255, 255, 0.02) 22%, transparent 36%);
}

.promo-real-phone-back-left {
  left: 18px;
  bottom: 38px;
  transform: rotate(-17deg) scale(0.86);
  opacity: 0.92;
}

.promo-real-phone-back-right {
  right: 18px;
  bottom: 34px;
  transform: rotate(16deg) scale(0.84);
  opacity: 0.9;
}

.promo-real-phone-front {
  position: relative;
  z-index: 2;
  width: 214px;
  transform: translateY(-4px);
  animation: promoFloat 4.4s ease-in-out infinite;
}

.promo-real-phone-ui {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: grid;
  gap: 0.45rem;
}

.promo-real-phone-chip {
  justify-self: start;
  padding: 0.2rem 0.52rem;
  border-radius: 999px;
  font-size: 0.58rem;
  font-weight: 800;
  color: #2f4f8d;
  background: rgba(244, 248, 255, 0.9);
}

.promo-real-phone-ui h4 {
  margin: 0;
  color: #ffffff;
  font-size: 0.95rem;
  font-weight: 800;
  line-height: 1.15;
  max-width: 9ch;
}

.promo-real-phone-metric {
  padding: 0.68rem;
  border-radius: 15px;
  background: linear-gradient(140deg, rgba(69, 116, 211, 0.95) 0%, rgba(71, 154, 234, 0.92) 100%);
  color: #ffffff;
  box-shadow: 0 12px 24px rgba(22, 47, 101, 0.24);
}

.promo-real-phone-metric small {
  display: block;
  font-size: 0.58rem;
  opacity: 0.82;
  margin-bottom: 0.14rem;
}

.promo-real-phone-metric strong {
  font-size: 1.08rem;
  line-height: 1;
}

.promo-real-phone-tags {
  display: grid;
  gap: 0.35rem;
}

.promo-real-phone-tags span {
  height: 31px;
  display: flex;
  align-items: center;
  padding: 0 0.6rem;
  border-radius: 11px;
  background: rgba(247, 250, 255, 0.9);
  color: #2e3d59;
  font-size: 0.62rem;
  font-weight: 700;
}

.promo-real-phone-cta {
  height: 34px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.64rem;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #284a9c 0%, #2f6fd1 100%);
}

.promo-b2b-console {
  position: absolute;
  right: 8px;
  top: -38%;
  z-index: 3;
  width: 220px;
  border-radius: 18px;
  padding: 0.82rem;
  background: rgba(11, 21, 50, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(179, 204, 255, 0.3);
  box-shadow: 0 18px 30px rgba(14, 27, 67, 0.28);
}

.promo-b2b-console-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
}

.promo-b2b-console-head strong {
  color: #f4f7ff;
  font-size: 0.72rem;
  font-weight: 800;
}

.promo-b2b-console-head span {
  display: inline-flex;
  padding: 0.15rem 0.42rem;
  border-radius: 999px;
  background: rgba(148, 254, 189, 0.16);
  color: #b8ffd4;
  font-size: 0.56rem;
  font-weight: 800;
  text-transform: uppercase;
}

.promo-b2b-console-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin-bottom: 0.55rem;
}

.promo-b2b-console-grid div {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.45rem;
}

.promo-b2b-console-grid small {
  display: block;
  color: rgba(236, 243, 255, 0.8);
  font-size: 0.52rem;
  margin-bottom: 0.12rem;
}

.promo-b2b-console-grid strong {
  color: #ffffff;
  font-size: 0.74rem;
}

.promo-b2b-console-lines {
  display: grid;
  gap: 0.3rem;
}

.promo-b2b-console-lines span {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: rgba(235, 242, 255, 0.9);
  font-size: 0.62rem;
}

.promo-b2b-console-lines i {
  color: #96bbff;
}

@keyframes promoFloat {
  0%,
  100% {
    transform: translateY(-4px);
  }

  50% {
    transform: translateY(-11px);
  }
}

.footer-promo-access {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  align-self: end;
  justify-self: end;
  justify-content: flex-end;
  width: min(100%, 320px);
}

.promo-access-card {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  width: 100%;
  padding: 0.8rem 1.05rem;
  border-radius: 18px;
  background: linear-gradient(135deg, #ffffff 0%, #fafbff 100%);
  text-decoration: none;
  color: #1d2740;
  box-shadow:
    0 12px 24px rgba(25, 44, 93, 0.14),
    0 1px 0 rgba(255, 255, 255, 1) inset,
    inset 0 0 0 1px rgba(99, 102, 241, 0.08);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.promo-access-card:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #fff7f8 0%, #ffffff 100%);
  box-shadow:
    0 16px 28px rgba(193, 18, 31, 0.18),
    0 1px 0 rgba(255, 255, 255, 1) inset,
    inset 0 0 0 1px rgba(193, 18, 31, 0.22);
  color: #c1121f;
}

.promo-access-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fff1f3 0%, #ffe7eb 100%);
  color: #c1121f;
  font-size: 1.25rem;
}

.promo-access-card:hover .promo-access-icon {
  background: linear-gradient(135deg, #ffe3e8 0%, #ffd3db 100%);
  color: #b10f1b;
}

.promo-access-body {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.promo-access-body small {
  color: #7383a3;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.promo-access-body strong {
  color: #1d2740;
  font-size: 0.82rem;
  font-weight: 800;
  line-height: 1.2;
}

.footer-main {
  padding: 2.5rem 0 2rem;
}

.footer-main-grid {
  display: grid;
  grid-template-columns: minmax(260px, 1.05fr) minmax(0, 1.9fr) minmax(220px, 0.82fr);
  gap: 2rem;
  align-items: start;
}

.footer-link-stack {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.footer-link-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(150px, 1fr));
  gap: 1.5rem;
}



.footer-brand-block {
  display: flex;
  flex-direction: column;
  max-width: 360px;
}

.footer-brand-copy {
  margin-top: 1rem;
}

.footer-logo-link {
  display: inline-flex;
  align-items: center;
  margin-bottom: 1.55rem;
}

.footer-logo {
  height: 65px;
  width: auto;
}

.footer-tagline {
  font-size: 0.68rem;
  font-weight: 800;
  color: #20242b;
  line-height: 1.45;
  letter-spacing: 0.08em;
  margin: 0.2rem 0 0.8rem;
}

.footer-desc {
  color: #5c6470;
  font-size: 0.88rem;
  line-height: 1.65;
  margin: 0 0 0.9rem;
}

.footer-brand-points {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.footer-brand-points li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  color: #2f3640;
  font-size: 0.84rem;
  line-height: 1.45;
}

.footer-brand-points i {
  color: #d71920;
  margin-top: 0.18rem;
}

.footer-heading {
  font-size: 0.82rem;
  font-weight: 800;
  color: #1a1f28;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin: 0 0 1.2rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li + li {
  margin-top: 0.9rem;
}

.footer-links a {
  color: #5d6572;
  text-decoration: none;
  font-size: 0.87rem;
  line-height: 1.45;
  transition: color 0.2s ease, transform 0.2s ease;
}

.footer-links a:hover {
  color: #d71920;
  transform: translateX(4px);
}

.footer-support-card {
  align-self: center;
  padding: 0.9rem;
  border-radius: 20px;
  background: #ffffff;
  border: 1px solid #e6e9ef;
  box-shadow: none;
}

.footer-support-kicker {
  display: inline-flex;
  align-items: center;
  padding: 0.32rem 0.62rem;
  border-radius: 999px;
  background: #fff0f1;
  color: #d71920;
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.7rem;
}

.footer-support-title {
  color: #1a1f28;
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0 0 0.42rem;
}

.footer-support-text {
  color: #606877;
  font-size: 0.78rem;
  line-height: 1.5;
  margin: 0 0 0.7rem;
}

.footer-support-divider {
  position: relative;
  text-align: center;
  margin: 0.65rem 0;
}

.footer-support-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e2e6ec;
}

.footer-support-divider span {
  position: relative;
  z-index: 1;
  display: inline-block;
  padding: 0 0.55rem;
  background: #fbfcfd;
  color: #9098a3;
  font-size: 0.74rem;
}

.footer-support-phone,
.footer-support-mail {
  display: block;
  text-align: center;
  text-decoration: none;
}

.footer-support-phone {
  color: #1a1f28;
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.15rem;
}

.footer-support-mail {
  color: #606877;
  font-size: 0.76rem;
}

.footer-support-phone:hover,
.footer-support-mail:hover {
  color: #d71920;
}

.footer-bottom {
  background: #ffffff;
  border-top: 1px solid #e7ebf0;
}

.footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.82rem 0;
}

.footer-copyright {
  margin: 0;
  color: #5d6572;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  flex: 1 1 auto;
}

.footer-dev-link {
  display: inline-flex;
  align-items: center;
  padding: 0;
  background: transparent;
  border: none;
}

.footer-dev-logo {
  height: 22px;
  width: auto;
}

.footer-socials {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex: 0 0 auto;
}

.footer-locale-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.footer-locale-dropdown {
  height: 32px;
  padding: 0 2rem 0 0.8rem;
  border: 1px solid #dce2ea;
  border-radius: 999px;
  background-color: #ffffff;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="%234b5565"><path d="M4.5 6l3.5 3.5L11.5 6z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
  background-size: 14px;
  color: #4b5565;
  font-size: 0.72rem;
  font-weight: 800;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  transition: all 0.2s ease;
}

.footer-locale-dropdown:hover {
  background-color: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="%23c1121f"><path d="M4.5 6l3.5 3.5L11.5 6z"/></svg>');
}

.footer-locale-dropdown:focus {
  outline: none;
  border-color: #c1121f;
  box-shadow: 0 0 0 3px rgba(193, 18, 31, 0.1);
}

.footer-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid #dce2ea;
  background: #ffffff;
  color: #4b5565;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.footer-social-link:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}

@media (max-width: 1199px) {
  .footer-promo-grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(400px, 1.2fr);
  }

  .footer-promo-access {
    grid-column: 1 / -1;
    flex-direction: row;
    justify-self: stretch;
    width: 100%;
  }

  .promo-direct-image {
    max-width: 800px;
  }

  .footer-main-grid {
    grid-template-columns: minmax(220px, 1fr) minmax(0, 1.8fr);
  }

  .footer-support-card {
    grid-column: 1 / -1;
    max-width: 320px;
  }
}

@media (max-width: 991px) {
  .footer-shell {
    padding-top: 2.4rem;
  }

  .footer-promo {
    border-radius: 24px;
    margin-top: clamp(4rem, 8vw, 5.2rem);
    margin-bottom: 1.3rem;
  }

  .footer-promo-grid {
    grid-template-columns: 1fr;
  }

  .footer-promo-copy {
    max-width: 100%;
    padding-left: 0.8rem;
  }

  .footer-promo-title {
    max-width: 100%;
  }

  .footer-promo-stage {
    min-height: 85px;
    margin: 0 auto;
    width: min(100%, 900px);
  }

  .promo-direct-image {
    max-width: 100%;
    transform: translateY(-28%);
  }

  .footer-promo-trust {
    margin-top: 0.8rem;
  }

  .footer-promo-access {
    flex-direction: row;
    justify-self: stretch;
    width: 100%;
  }

  .footer-main-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .footer-link-stack {
    grid-column: 1 / -1;
  }
}

@media (max-width: 767px) {
  .footer-promo {
    padding: 0.8rem;
    border-radius: 20px;
    margin-top: clamp(3.2rem, 10vw, 4.4rem);
    margin-bottom: 1rem;
  }

  .footer-promo-copy {
    padding-left: 0.4rem;
  }

  .footer-promo-title {
    font-size: clamp(1.55rem, 9vw, 2.2rem);
    max-width: 100%;
  }

  .footer-promo-stage {
    min-height: 55px;
  }

  .footer-promo-trust {
    flex-wrap: wrap;
  }

  .promo-direct-image {
    transform: translateY(-24%);
    border-radius: 8px;
  }

  .footer-promo-trust-item {
    font-size: 0.64rem;
  }

  .footer-promo-access {
    flex-direction: column;
  }

  .footer-main {
    padding-top: 1.2rem;
  }

  .footer-main-grid {
    grid-template-columns: 1fr;
  }

  .footer-link-grid {
    grid-template-columns: 1fr;
  }

  .footer-brand-block,
  .footer-support-card {
    max-width: none;
  }

  .footer-bottom-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
