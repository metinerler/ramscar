<template>
  <div class="my-list-page">
    <section class="my-list-shell">
      <div class="container">
        <div class="my-list-page-head">
          <div>
            <span class="my-list-kicker">Özel Liste</span>
            <h1>Listem</h1>
            <p>Seçtiğin ürünleri burada yönetebilir, Excel çıktısı alabilir ve ürün detaylarına hızlıca dönebilirsin.</p>
          </div>

          <NuxtLink to="/urunler" class="my-list-back">
            <i class="bi bi-arrow-left"></i>Ürünlere Dön
          </NuxtLink>
        </div>

        <div class="my-list-layout">
          <aside class="my-list-sidebar">
            <div class="my-list-profile-card">
              <span class="my-list-avatar">
                <i class="bi bi-list-stars"></i>
              </span>

              <span class="my-list-sidebar-kicker">Kişisel Ürün Listesi</span>
              <h2>{{ items.length }} ürün seçtin</h2>
              <p>Listeyi temizleyebilir, dışa aktarabilir veya ürünleri tekrar gözden geçirebilirsin.</p>

              <div class="my-list-stats">
                <div class="my-list-stat">
                  <strong>{{ items.length }}</strong>
                  <span>Toplam Ürün</span>
                </div>
                <div class="my-list-stat">
                  <strong>{{ referenceCount }}</strong>
                  <span>Referanslı</span>
                </div>
              </div>

              <div class="my-list-actions">
                <button type="button" class="list-action-btn primary" :disabled="!items.length" @click="exportToExcel">
                  <i class="bi bi-file-earmark-excel"></i>Excel Olarak İndir
                </button>
                <button type="button" class="list-action-btn ghost" :disabled="!items.length" @click="clearList">
                  <i class="bi bi-trash3"></i>Listeyi Temizle
                </button>
              </div>
            </div>

            <div class="my-list-note-card">
              <span class="my-list-note-kicker">Liste Notu</span>
              <p>Excel çıktısı ürün adı, ürün kodu, OEM ve eşdeğer referans alanlarını birlikte indirir.</p>
            </div>
          </aside>

          <div class="my-list-main">
            <div class="my-list-main-head">
              <span class="my-list-count">
                <i class="bi bi-box-seam"></i>{{ items.length }} ürün listede
              </span>
              <span class="my-list-subtle">Sağdaki ürünleri tek tek kaldırabilir veya detay sayfasına geçebilirsin.</span>
            </div>

            <div v-if="!items.length" class="my-list-empty">
              <i class="bi bi-clipboard-x"></i>
              <h3>Listen şu an boş</h3>
              <p>Ürünler sayfasına gidip listeye ürün eklediğinde burada kendi seçim ekranın oluşacak.</p>
              <NuxtLink to="/urunler" class="empty-link">Ürünlere Git</NuxtLink>
            </div>

            <div v-else class="my-list-grid">
              <article v-for="item in items" :key="item.id" class="my-list-card">
                <div class="my-list-card-media">
                  <img :src="item.image || '/hero1.png'" :alt="item.title" class="my-list-card-image">
                </div>

                <div class="my-list-card-body">
                  <div class="my-list-card-top">
                    <div>
                      <span class="my-list-brand">{{ item.brand || 'RAMSCAR' }}</span>
                      <h3>{{ item.title }}</h3>
                    </div>

                    <button type="button" class="my-list-remove" @click="removeProduct(item.id)">
                      <i class="bi bi-x-lg"></i>
                    </button>
                  </div>

                  <div class="my-list-chip-row">
                    <span>{{ item.category || 'Filtre' }}</span>
                    <span>{{ item.productCode }}</span>
                  </div>

                  <p>{{ item.description }}</p>

                  <div class="my-list-ref-grid">
                    <span v-if="item.oemNumbers"><strong>OEM</strong>{{ item.oemNumbers }}</span>
                    <span v-if="item.mannCode"><strong>Mann</strong>{{ item.mannCode }}</span>
                    <span v-if="item.mahleCode"><strong>Mahle</strong>{{ item.mahleCode }}</span>
                    <span v-if="item.boschCode"><strong>Bosch</strong>{{ item.boschCode }}</span>
                    <span v-if="item.ufiCode"><strong>UFI</strong>{{ item.ufiCode }}</span>
                  </div>

                  <div class="my-list-card-footer">
                    <NuxtLink :to="`/urunler/${item.id}`" class="my-list-detail">
                      <i class="bi bi-arrow-up-right-circle"></i>Detaya Git
                    </NuxtLink>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'

const { items, syncFromStorage, removeProduct, clearList, exportToExcel } = useProductList()

const referenceCount = computed(() => items.value.filter((item) =>
  item.oemNumbers || item.mannCode || item.mahleCode || item.boschCode || item.ufiCode
).length)

onMounted(() => {
  syncFromStorage()
})
</script>

<style scoped>
.my-list-page {
  background: linear-gradient(180deg, #f6f7f9 0%, #ffffff 42%, #f5f7fa 100%);
}

.my-list-shell {
  padding: 8.9rem 0 4rem;
}

.my-list-page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.4rem;
}

.my-list-kicker,
.my-list-sidebar-kicker,
.my-list-note-kicker {
  display: inline-flex;
  align-items: center;
  color: #c1121f;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.my-list-page-head h1 {
  margin: 0.35rem 0 0.55rem;
  color: #111827;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.05em;
}

.my-list-page-head p {
  max-width: 56ch;
  margin: 0;
  color: #667085;
  line-height: 1.7;
}

.my-list-back,
.empty-link,
.my-list-detail {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.78rem 1rem;
  border-radius: 14px;
  border: 1px solid #dce2ea;
  background: #ffffff;
  color: #111827;
  text-decoration: none;
  font-weight: 700;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.my-list-back:hover,
.empty-link:hover,
.my-list-detail:hover {
  border-color: #f1b7bd;
  color: #c1121f;
  transform: translateY(-1px);
}

.my-list-layout {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  gap: 1.1rem;
  align-items: start;
}

.my-list-sidebar {
  position: sticky;
  top: 118px;
  display: grid;
  gap: 1rem;
}

.my-list-profile-card,
.my-list-note-card,
.my-list-main,
.my-list-empty,
.my-list-card {
  border: 1px solid #e7ebf0;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 16px 38px rgba(15, 23, 42, 0.05);
}

.my-list-profile-card {
  padding: 1.2rem;
}

.my-list-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-bottom: 1rem;
  border-radius: 18px;
  background: #f3f5f8;
  color: #111827;
  font-size: 1.45rem;
}

.my-list-profile-card h2 {
  margin: 0.4rem 0 0.55rem;
  color: #111827;
  font-size: 1.6rem;
  font-weight: 900;
  letter-spacing: -0.05em;
}

.my-list-profile-card p,
.my-list-note-card p {
  margin: 0;
  color: #667085;
  line-height: 1.7;
}

.my-list-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
  margin-top: 1rem;
}

.my-list-stat {
  padding: 0.95rem;
  border-radius: 18px;
  background: #f7f8fb;
  border: 1px solid #edf0f4;
}

.my-list-stat strong {
  display: block;
  margin-bottom: 0.22rem;
  color: #111827;
  font-size: 1.15rem;
  font-weight: 900;
}

.my-list-stat span {
  color: #667085;
  font-size: 0.78rem;
  font-weight: 700;
}

.my-list-actions {
  display: grid;
  gap: 0.7rem;
  margin-top: 1rem;
}

.list-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.88rem 1rem;
  border-radius: 16px;
  border: 1px solid transparent;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
}

.list-action-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.list-action-btn.primary {
  background: #171b22;
  color: #ffffff;
}

.list-action-btn.ghost {
  background: #ffffff;
  border-color: #dce2ea;
  color: #111827;
}

.list-action-btn:not(:disabled):hover {
  transform: translateY(-1px);
}

.my-list-note-card {
  padding: 1.15rem;
}

.my-list-note-kicker {
  margin-bottom: 0.55rem;
}

.my-list-main {
  padding: 1rem;
}

.my-list-main-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 0.95rem;
  border-bottom: 1px solid #eceff4;
}

.my-list-count {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.72rem 0.95rem;
  border-radius: 999px;
  background: #f7f8fb;
  color: #111827;
  font-size: 0.9rem;
  font-weight: 800;
}

.my-list-count i {
  color: #c1121f;
}

.my-list-subtle {
  color: #667085;
  font-size: 0.88rem;
  line-height: 1.6;
}

.my-list-empty {
  padding: 4rem 1.25rem;
  text-align: center;
}

.my-list-empty i {
  display: block;
  margin-bottom: 0.9rem;
  color: #cbd5e1;
  font-size: 2.6rem;
}

.my-list-empty h3 {
  margin: 0 0 0.5rem;
  color: #111827;
  font-size: 1.5rem;
  font-weight: 800;
}

.my-list-empty p {
  max-width: 46ch;
  margin: 0 auto 1rem;
  color: #667085;
  line-height: 1.7;
}

.my-list-grid {
  display: grid;
  gap: 1rem;
}

.my-list-card {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 1rem;
  padding: 1rem;
}

.my-list-card-media {
  border-radius: 18px;
  overflow: hidden;
  background: #f3f4f6;
}

.my-list-card-image {
  width: 100%;
  height: 100%;
  min-height: 180px;
  object-fit: cover;
  display: block;
}

.my-list-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.my-list-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.my-list-brand {
  display: inline-flex;
  margin-bottom: 0.3rem;
  color: #c1121f;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.my-list-card-top h3 {
  margin: 0;
  color: #111827;
  font-size: 1.05rem;
  font-weight: 800;
  line-height: 1.35;
}

.my-list-remove {
  width: 40px;
  height: 40px;
  border: 1px solid #dce2ea;
  border-radius: 12px;
  background: #ffffff;
  color: #6b7280;
  cursor: pointer;
}

.my-list-chip-row,
.my-list-ref-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.my-list-chip-row span,
.my-list-ref-grid span {
  display: inline-flex;
  align-items: center;
  gap: 0.36rem;
  padding: 0.46rem 0.62rem;
  border-radius: 999px;
  background: #f7f8fb;
  border: 1px solid #e9edf3;
  color: #4b5563;
  font-size: 0.76rem;
}

.my-list-ref-grid strong {
  color: #c1121f;
  font-weight: 800;
}

.my-list-card-body p {
  margin: 0;
  color: #667085;
  line-height: 1.7;
}

.my-list-card-footer {
  margin-top: auto;
  padding-top: 0.15rem;
}

@media (max-width: 1199px) {
  .my-list-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .my-list-sidebar {
    position: static;
  }
}

@media (max-width: 991px) {
  .my-list-page-head,
  .my-list-main-head {
    flex-direction: column;
    align-items: stretch;
  }

  .my-list-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .my-list-shell {
    padding: 8.4rem 0 3rem;
  }

  .my-list-back,
  .empty-link,
  .my-list-detail,
  .list-action-btn {
    width: 100%;
  }

  .my-list-stats {
    grid-template-columns: 1fr;
  }

  .my-list-card {
    padding: 0.9rem;
    border-radius: 18px;
  }
}
</style>
