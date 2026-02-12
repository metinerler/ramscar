<template>
  <div>
    <Header />
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Bootstrap JS'i sadece client-side'da import et
if (import.meta.client) {
  // @ts-ignore
  await import('bootstrap/dist/js/bootstrap.bundle.min.js')
}
</script>

<style scoped>
main {
  min-height: 60vh;
}
</style>
