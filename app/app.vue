<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css'
    }
  ]
})
</script>

<style>
:root {
  --primary-dark: #1a1a1a;
  --primary-black: #0a0a0a;
  --secondary-gray: #6c757d;
  --light-gray: #f8f9fa;
  --dark-gray: #2d2d2d;
  --white: #ffffff;
  --text-color: #333333;
  --text-light: #666666;
  --font-family-base: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --border-radius: 0.5rem;
  --border-radius-lg: 0.75rem;
  --box-shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
  --box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --box-shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
  --transition-base: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-family-base);
  color: var(--text-color);
  line-height: 1.6;
  background-color: var(--white);
  background-image: 
    repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(0, 0, 0, 0.04) 49px, rgba(0, 0, 0, 0.04) 50px),
    repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(0, 0, 0, 0.04) 49px, rgba(0, 0, 0, 0.04) 50px);
  background-size: 50px 50px;
  position: relative;
}

/* iOS Style Grid Background */
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
  background-size: 30px 30px;
  pointer-events: none;
  z-index: 0;
}

body > * {
  position: relative;
  z-index: 1;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  color: var(--primary-dark);
  margin-bottom: 1rem;
  line-height: 1.3;
}

h1 {
  font-size: 2.5rem;
}

h2 {
  font-size: 2rem;
}

h3 {
  font-size: 1.5rem;
}

@media (min-width: 768px) {
  h1 { font-size: 3rem; }
  h2 { font-size: 2.5rem; }
  h3 { font-size: 1.75rem; }
}

p {
  margin-bottom: 1rem;
  color: var(--text-color);
}

a {
  color: var(--primary-dark);
  text-decoration: none;
  transition: var(--transition-base);
}

a:hover {
  color: var(--dark-gray);
}

.btn-primary {
  background-color: var(--primary-dark);
  border-color: var(--primary-dark);
  color: var(--white);
  padding: 0.75rem 2rem;
  font-weight: 500;
  transition: var(--transition-base);
  border-radius: var(--border-radius);
}

.btn-primary:hover {
  background-color: var(--primary-black);
  border-color: var(--primary-black);
  transform: translateY(-2px);
  box-shadow: var(--box-shadow);
}

.btn-outline-primary {
  border-color: var(--primary-dark);
  color: var(--primary-dark);
  padding: 0.75rem 2rem;
  font-weight: 500;
  transition: var(--transition-base);
  border-radius: var(--border-radius);
}

.btn-outline-primary:hover {
  background-color: var(--primary-dark);
  border-color: var(--primary-dark);
  color: var(--white);
}

.card {
  border: none;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow-sm);
  transition: var(--transition-base);
  overflow: hidden;
}

.card:hover {
  box-shadow: var(--box-shadow);
  transform: translateY(-5px);
}

section {
  padding: 4rem 0;
}

@media (min-width: 768px) {
  section {
    padding: 6rem 0;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.bg-light-gray {
  background-color: var(--light-gray);
}

.bg-navy {
  background-color: var(--primary-dark);
  color: var(--white);
}

.text-navy {
  color: var(--primary-dark);
}

.shadow-custom {
  box-shadow: var(--box-shadow);
}

.shadow-lg {
  box-shadow: var(--box-shadow-lg) !important;
}

/* Hero Section Styles */
/* Healance Hero Styles */
.hero-healance {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.hero-overlay-healance {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(180, 180, 180, 0.75) 0%, rgba(26, 26, 26, 0.65) 50%, rgba(10, 10, 10, 0.75) 100%);
  z-index: 1;
}

.hero-content-healance {
  position: relative;
  z-index: 2;
  padding: 4rem 2rem;
  animation: fadeInUp 1s ease-out;
  max-width: 900px;
  margin-left: 200px;
}

.hero-title-healance {
  font-size: 4rem;
  line-height: 1.1;
  margin-bottom: 2rem;
  font-weight: 300;
}

.hero-title-healance .title-light {
  display: block;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 300;
  font-size: 3.5rem;
}

.hero-title-healance .title-bold {
  display: block;
  color: var(--white);
  font-weight: 400;
  font-size: 4rem;
}

.hero-subtitle {
  max-width: 500px;
  margin-bottom: 2.5rem;
  font-size: 1rem;
  line-height: 1.7;
}

.hero-cta-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}

.btn-healance-primary {
  background: var(--white);
  color: var(--primary-dark);
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: 500;
  transition: var(--transition-base);
  display: inline-block;
  text-decoration: none;
}

.btn-healance-primary:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(255, 255, 255, 0.2);
}

.btn-healance-link {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.3);
  text-underline-offset: 4px;
  transition: var(--transition-base);
  font-size: 0.95rem;
}

.btn-healance-link:hover {
  color: var(--white);
  text-decoration-color: var(--white);
}

/* Bottom Feature Cards */
.feature-cards-bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 3;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.feature-card-healance {
  padding: 1.5rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition-base);
}

.feature-card-healance:hover {
  background: rgba(255, 255, 255, 0.05);
}

.feature-card-healance:last-child {
  border-right: none;
}

.feature-icon {
  font-size: 1.75rem;
  color: rgba(255, 255, 255, 0.9);
  flex-shrink: 0;
}

.feature-card-healance h6 {
  color: var(--white);
  font-weight: 500;
  font-size: 0.95rem;
}

.feature-card-healance small {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .hero-content-healance {
    margin-left: 0;
  }
  
  .hero-title-healance {
    font-size: 2.5rem;
  }
  
  .hero-title-healance .title-light {
    font-size: 2rem;
  }
  
  .hero-title-healance .title-bold {
    font-size: 2.5rem;
  }
  
  .feature-card-healance {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .feature-card-healance:last-child {
    border-bottom: none;
  }
}

/* CTA Banner Section */
.cta-banner {
  position: relative;
  padding: 120px 0;
  overflow: hidden;
  margin-bottom: 0;
}

.cta-banner-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.cta-banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 10, 10, 0.65);
  z-index: 1;
}

.cta-banner-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

.cta-banner-title {
  font-size: 3rem;
  font-weight: 600;
  color: white;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.cta-banner-subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
}

@media (max-width: 768px) {
  .cta-banner {
    padding: 80px 0;
  }
  
  .cta-banner-title {
    font-size: 2rem;
  }
  
  .cta-banner-subtitle {
    font-size: 1rem;
  }
}
.services-balance {
  background: #f8f9fa;
  padding: 100px 0;
}

.services-left {
  padding-right: 2rem;
}

.services-label {
  font-size: 0.85rem;
  color: #666;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.services-main-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: #1a1a1a;
  line-height: 1.3;
  margin-bottom: 1.5rem;
}

.services-main-description {
  font-size: 1rem;
  color: #666;
  line-height: 1.7;
  margin-bottom: 0;
}

.services-image img {
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.service-card-balance {
  position: relative;
  overflow: hidden;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 18px;
  padding: 2rem 1.5rem;
  height: 100%;
  transition: border-color 0.3s ease;
}

.service-card-balance::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 18px;
  padding: 2px;
  background: linear-gradient(135deg, var(--accent-start, #c1121f) 0%, var(--accent-end, #e63946) 100%);
  -webkit-mask: 
    linear-gradient(#fff 0 0) content-box, 
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.service-card-balance:hover {
  border-color: transparent;
}

.service-card-balance:hover::before {
  opacity: 1;
}

.service-icon-wrapper {
  width: 50px;
  height: 50px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.service-icon-wrapper i {
  font-size: 1.5rem;
  color: #1a1a1a;
}

.service-title-balance {
  font-size: 1.15rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.75rem;
}

.service-text-balance {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.service-card-link :deep(.btn-custom) {
  position: relative;
  z-index: 1;
}

@media (max-width: 991px) {
  .services-balance {
    padding: 60px 0;
  }
  
  .services-left {
    padding-right: 0;
    margin-bottom: 3rem;
  }
  
  .services-main-title {
    font-size: 2rem;
  }
  
  .services-image {
    margin-bottom: 2rem;
  }
}

/* Old Services Healance Section */
.services-healance {
  background: #f8f9fa;
  display: none;
}

/* Expertise Section */
.expertise-section {
  background: white;
  padding: 100px 0;
}

.expertise-content {
  padding-right: 2rem;
}

.expertise-label {
  font-size: 0.85rem;
  color: #666;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.expertise-title {
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 1.5rem;
}

.expertise-title .title-dark {
  display: block;
  font-weight: 600;
  color: #1a1a1a;
}

.expertise-title .title-light {
  display: block;
  font-weight: 300;
  color: #ff3132;
}

.expertise-description {
  font-size: 0.95rem;
  color: #666;
  line-height: 1.7;
  margin-bottom: 2rem;
}



.btn-expertise:hover {
  background: #1a1a1a;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.expertise-feature {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.expertise-feature:hover {
  background: #f0f0f0;
}

.expertise-feature i {
  font-size: 1.5rem;
  color: #1a1a1a;
  flex-shrink: 0;
}

.expertise-feature h6 {
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.25rem;
}

.expertise-feature small {
  font-size: 0.8rem;
  color: #666;
}

.expertise-image {
  padding-left: 2rem;
}

.expertise-image img {
  border-radius: 12px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

@media (max-width: 991px) {
  .expertise-section {
    padding: 60px 0;
  }
  
  .expertise-content {
    padding-right: 0;
    margin-bottom: 3rem;
  }
  
  .expertise-title {
    font-size: 2.2rem;
  }
  
  .expertise-image {
    padding-left: 0;
  }
}

.services-header {
  background: #fff;
  padding: 80px 0 60px 0;
  text-align: center;
}

.services-subtitle {
  font-size: 0.85rem;
  color: #666;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.services-title {
  font-size: 2.5rem;
  line-height: 1.3;
  margin-bottom: 1.5rem;
}

.services-title .title-gray {
  display: block;
  color: #999;
  font-weight: 300;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.services-title .title-dark {
  display: block;
  color: #1a1a1a;
  font-weight: 600;
  font-size: 2.5rem;
}

.services-description {
  color: #666;
  font-size: 1rem;
  line-height: 1.8;
  margin-top: 1.5rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.services-cards-wrapper {
  position: relative;
  padding: 80px 0;
  overflow: hidden;
}

.services-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.services-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.services-content {
  position: relative;
  z-index: 2;
}

.service-card-healance {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  height: 100%;
  transition: all 0.3s ease;
}

.service-card-healance:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-5px);
}

.service-number {
  font-size: 2rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 1.5rem;
}

.service-card-title {
  color: #fff;
  font-weight: 600;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.service-card-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 0;
}

.btn-services-white {
  display: inline-block;
  padding: 14px 40px;
  background: var(--white);
  color: var(--primary-dark);
  border: none;
  border-radius: 50px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
}

.btn-services-white:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
  .services-header {
    padding: 60px 0 40px 0;
  }
  
  .services-title {
    font-size: 2rem;
  }
  
  .services-title .title-gray {
    font-size: 1.2rem;
  }
  
  .services-title .title-dark {
    font-size: 1.8rem;
  }
  
  .services-description {
    font-size: 0.9rem;
  }
  
  .services-cards-wrapper {
    padding: 60px 0;
  }
  
  .service-card-healance {
    padding: 2rem 1.5rem;
    margin-bottom: 1rem;
  }
}

/* Hero Carousel Styles */
.carousel {
  position: relative;
}

.hero-slide {
  position: relative;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(10, 10, 10, 0.85) 0%, rgba(26, 26, 26, 0.75) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  animation: fadeInUp 0.8s ease-out;
}

.carousel-indicators {
  z-index: 3;
}

.carousel-indicators button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin: 0 6px;
  background-color: rgba(255, 255, 255, 0.5);
}

.carousel-indicators button.active {
  background-color: var(--white);
}

.carousel-control-prev,
.carousel-control-next {
  width: 60px;
  opacity: 0.8;
  z-index: 3;
}

.carousel-control-prev:hover,
.carousel-control-next:hover {
  opacity: 1;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  width: 40px;
  height: 40px;
}

@media (max-width: 768px) {
  .hero-slide {
    min-height: 70vh;
  }
  
  .display-3 {
    font-size: 2rem !important;
  }
  
  .lead {
    font-size: 1rem !important;
  }
}

.hero-section-modern {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  overflow: hidden;
  position: relative;
  padding: 0;
  min-height: auto;
}

.hero-left {
  padding: 2rem 2rem;
  border-right: 1px solid #e9ecef;
  min-height: 520px;
  position: relative;
  background-size: cover !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}

.hero-left::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(248, 249, 250, 0.85) 100%);
  z-index: 0;
}

.hero-left .form-container {
  position: relative;
  z-index: 1;
  margin: 0 auto;
}

.hero-right {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  padding: 2rem 2.5rem;
  min-height: 520px;
}

.form-container {
  width: 100%;
  max-width: 320px;
}

.upload-box {
  border: 2px dashed #dee2e6;
  border-radius: var(--border-radius-lg);
  padding: 1rem;
  text-align: center;
  cursor: pointer;
  transition: var(--transition-base);
  background: #f8f9fa;
}

.upload-box:hover {
  border-color: var(--primary-navy);
  background: #f0f4f8;
}

.upload-content {
  font-size: 1.5rem;
  color: var(--primary-blue);
}

.upload-content i {
  display: block;
  margin-bottom: 0.25rem;
}

input.form-control,
input.form-control-sm,
textarea.form-control,
.form-control-lg,
.form-select,
.form-select-sm {
  border: 1px solid #dee2e6 !important;
  border-radius: 0.25rem !important;
  padding: 0.5rem 0.75rem !important;
  font-size: 0.875rem !important;
  color: var(--text-color) !important;
  background-color: #ffffff !important;
}

input.form-control:focus,
input.form-control-sm:focus,
textarea.form-control:focus,
.form-control-lg:focus,
.form-select:focus,
.form-select-sm:focus {
  border-color: var(--primary-blue) !important;
  box-shadow: 0 0 0 0.15rem rgba(44, 95, 141, 0.1) !important;
  color: var(--text-color) !important;
}

.form-label {
  font-size: 0.8rem;
  margin-bottom: 0.35rem;
  font-weight: 600;
  color: var(--primary-navy);
}

/* Process Flow */
.process-flow {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin: 1rem 0;
  padding: 1rem;
  background: rgba(26, 58, 92, 0.05);
  border-radius: var(--border-radius-lg);
}

.process-step {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  min-width: 120px;
}

.step-icon {
  font-size: 1.5rem;
  color: var(--primary-navy);
  flex-shrink: 0;
}

.step-icon i {
  display: block;
}

.process-step h6 {
  font-size: 0.75rem;
  margin: 0;
}

.process-step small {
  display: block;
  font-size: 0.7rem;
}

.process-arrow {
  color: var(--primary-blue);
  font-size: 0.875rem;
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .process-flow {
    flex-direction: column;
    gap: 1.5rem;
  }

  .process-arrow {
    transform: rotate(90deg);
    margin: -0.5rem 0;
  }
}

/* Capabilities */
.capabilities {
  padding: 1rem;
  background: rgba(44, 95, 141, 0.08);
  border-radius: var(--border-radius-lg);
  border-left: 4px solid var(--primary-navy);
  margin-top: 0.75rem;
}

.capabilities h5,
.capabilities h6 {
  font-size: 0.9rem !important;
  margin-bottom: 0.75rem !important;
}

.capability-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: var(--white);
  border-radius: var(--border-radius);
  transition: var(--transition-base);
  font-size: 0.8rem;
}

.capability-item:hover {
  box-shadow: var(--box-shadow-sm);
  transform: translateX(5px);
}

.capability-item i {
  font-size: 1.1rem;
  color: var(--primary-blue);
  flex-shrink: 0;
}

.capability-item span {
  font-weight: 500;
  color: var(--text-color);
  font-size: 0.8rem;
}

.hero-content h1 {
  line-height: 1.2;
  font-size: 4.75rem !important;
}

.hero-content .lead {
  font-size: 0.95rem;
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-left,
  .hero-right {
    border: none;
    padding: 1.5rem;
  }

  .hero-section-modern {
    min-height: auto;
  }

  .hero-left {
    min-height: auto;
    min-height: 500px;
  }

  .hero-right {
    min-height: auto;
    min-height: 500px;
  }
}

@media (max-width: 768px) {
  .form-container {
    max-width: 100%;
  }

  .hero-left,
  .hero-right {
    padding: 1rem;
    min-height: auto;
  }

  .hero-content h1 {
    font-size: 1.5rem;
  }

  .process-step {
    min-width: 100%;
  }

  .capabilities {
    padding: 1rem;
  }
}

.hero-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  overflow: hidden;
  position: relative;
  padding: 0;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  right: -10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(44, 95, 141, 0.05) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.min-vh-100 {
  min-height: 100vh;
}

.min-vh-75 {
  min-height: 75vh;
}

.hero-image-wrapper {
  position: relative;
  height: 100%;
}

.hero-image-wrapper img {
  object-fit: cover;
  height: 100%;
}

/* Floating Cards */
.floating-card {
  position: absolute;
  background: var(--white);
  border-radius: var(--border-radius-lg);
  padding: 1.25rem;
  border: 1px solid #e9ecef;
  animation: float 3s ease-in-out infinite;
}

.card-stat {
  bottom: 5%;
  left: 5%;
  width: 280px;
  animation-delay: 0s;
}

.card-stat-2 {
  top: 20%;
  right: 8%;
  width: 280px;
  animation-delay: 0.5s;
}

.card-stat-3 {
  bottom: 25%;
  right: 5%;
  width: 280px;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  font-size: 1.5rem;
  flex-shrink: 0;
}

.stat-icon.bg-primary {
  background-color: var(--primary-navy);
}

.badge {
  padding: 0.5rem 1rem !important;
  border-radius: 50px !important;
  font-size: 0.875rem !important;
  font-weight: 600 !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 0.5rem !important;
}

.badge.bg-primary {
  background-color: var(--primary-blue) !important;
  color: var(--white) !important;
}

.badge.bg-light {
  background-color: #f8f9fa !important;
  border: 1px solid #dee2e6 !important;
  color: var(--text-color) !important;
}

/* Responsive Adjustments */
@media (max-width: 1024px) {
  .card-stat,
  .card-stat-2,
  .card-stat-3 {
    display: none;
  }
  
  .hero-section .row {
    flex-direction: column;
  }
  
  .hero-image-wrapper {
    height: 400px;
    margin-top: 2rem;
  }
}

@media (max-width: 768px) {
  .ps-5, .pe-5 {
    padding-left: 1rem !important;
    padding-right: 1rem !important;
  }
  
  h1 {
    font-size: 1.75rem;
  }
  
  .display-4 {
    font-size: 1.75rem;
  }
}
</style>
