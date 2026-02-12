<template>
  <footer class="footer-gefco">
    <!-- Main Footer Content -->
    <div class="footer-content">
      <div class="container">
        <div class="row pb-5">
          <!-- Firma Bilgileri -->
          <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <div class="footer-brand mb-4">
              <h5 class="text-dark fw-600">◆ GEFCO LOJİSTİK</h5>
            </div>
            <p class="footer-description">
              Profesyonel lojistik ve uluslararası ticaret 
              danışmanlık hizmetleri ile yanınızdayız.
            </p>
          </div>

          <!-- Service Links -->
          <div class="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h6 class="footer-title mb-4">Hizmetler</h6>
            <ul class="list-unstyled footer-links">
              <li class="mb-3">
                <NuxtLink to="/hizmetler">İthalat & İhracat</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="/hizmetler">Gümrük Danışmanlığı</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="/hizmetler">Antrepo Hizmetleri</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="/hizmetler">Mevzuat Danışmanlığı</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Company Links -->
          <div class="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h6 class="footer-title mb-4">Şirket</h6>
            <ul class="list-unstyled footer-links">
              <li class="mb-3">
                <NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">Kariyer</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">Ekibimiz</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">Sertifikalar</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- News & Resources -->
          <div class="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h6 class="footer-title mb-4">Haberler</h6>
            <ul class="list-unstyled footer-links">
              <li class="mb-3">
                <NuxtLink to="/blog">Son Yazılar</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">Vaka Çalışmaları</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">E-Bülten</NuxtLink>
              </li>
              <li class="mb-3">
                <NuxtLink to="#">Basın Bültenleri</NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Connect & Contact -->
          <div class="col-lg-3 col-md-6">
            <h6 class="footer-title mb-4">İletişim</h6>
            <div class="footer-contact">
              <p class="footer-address mb-3">
                <strong>GEFCO LOJİSTİK</strong><br>
                İstanbul, Türkiye
              </p>
              <p class="footer-phone mb-3">
                <a href="tel:+90212555010">+90 (212) 555 01 10</a>
              </p>
              <div class="social-links">
                <a href="#" class="social-icon" aria-label="Instagram">
                  <i class="bi bi-instagram"></i>
                </a>
                <a href="#" class="social-icon" aria-label="Twitter">
                  <i class="bi bi-twitter"></i>
                </a>
                <a href="#" class="social-icon" aria-label="Facebook">
                  <i class="bi bi-facebook"></i>
                </a>
                <a href="#" class="social-icon" aria-label="LinkedIn">
                  <i class="bi bi-linkedin"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Bottom -->
    <div class="footer-bottom">
      <div class="container">
        <div class="row align-items-center py-4">
          <div class="col-md-6">
            <p class="footer-copyright mb-0">
              {{ footerText }}
            </p>
          </div>
          <div class="col-md-6 text-md-end">
            <ul class="list-unstyled d-flex gap-4 mb-0 justify-content-md-end">
              <li>
                <NuxtLink to="#">Gizlilik Politikası</NuxtLink>
              </li>
              <li>
                <NuxtLink to="#">Kullanım Şartları</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const footerText = ref('© 2024 GEFCO LOJİSTİK. Tüm hakları saklıdır.')

onMounted(async () => {
  try {
    const settingsRes = await $fetch('http://localhost:4000/api/settings')
    if ((settingsRes as any)?.footerText) {
      footerText.value = (settingsRes as any).footerText
    }
  } catch (error) {
    console.log('Settings yüklenemedi')
  }
})
</script>

<style scoped>
.footer-gefco {
  background: #ffffff;
  border-top: 1px solid #e5e5e5;
}

.footer-content {
  padding: 80px 0 40px 0;
}

.footer-brand h5 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  letter-spacing: 0.5px;
}

.footer-description {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.6;
}

.footer-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a1a;
  letter-spacing: 0.3px;
}

.footer-links {
  list-style: none;
}

.footer-links a {
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.footer-links a:hover {
  color: #1a1a1a;
  padding-left: 3px;
}

.footer-address {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.6;
}

.footer-address strong {
  color: #1a1a1a;
}

.footer-phone a {
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.footer-phone a:hover {
  color: #1a1a1a;
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.social-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  border-radius: 50%;
  color: #1a1a1a;
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-icon:hover {
  background: #1a1a1a;
  color: white;
  transform: translateY(-3px);
}

.footer-bottom {
  background: #f8f9fa;
  border-top: 1px solid #e5e5e5;
}

.footer-bottom a {
  color: #666;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.footer-bottom a:hover {
  color: #1a1a1a;
}

.footer-copyright {
  font-size: 0.85rem;
  color: #666;
}

@media (max-width: 768px) {
  .footer-content {
    padding: 60px 0 30px 0;
  }

  .col-md-6.text-md-end {
    text-align: start !important;
    margin-top: 1rem;
  }

  .footer-bottom .d-flex {
    flex-direction: column;
    gap: 1rem !important;
  }
}
</style>
