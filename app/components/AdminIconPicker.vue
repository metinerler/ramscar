<script setup lang="ts">
const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const show = ref(false)
const search = ref('')

const icons = [
  'bi-gear-fill', 'bi-gear', 'bi-wrench', 'bi-tools', 'bi-hammer', 'bi-screwdriver',
  'bi-lightbulb', 'bi-lightbulb-fill', 'bi-shield-check', 'bi-shield-fill', 'bi-shield',
  'bi-award', 'bi-award-fill', 'bi-star', 'bi-star-fill', 'bi-rocket', 'bi-rocket-fill',
  'bi-zap', 'bi-zap-fill', 'bi-wind', 'bi-fan', 'bi-thermometer', 'bi-thermometer-half',
  'bi-droplet', 'bi-droplet-fill', 'bi-droplet-half',
  'bi-fuel-pump', 'bi-fuel-pump-fill', 'bi-battery-full', 'bi-battery-half',
  'bi-filter', 'bi-filter-circle', 'bi-filter-circle-fill', 'bi-filter-square', 'bi-filter-square-fill',
  'bi-cpu', 'bi-cpu-fill', 'bi-chip', 'bi-box', 'bi-box-fill', 'bi-boxes',
  'bi-archive', 'bi-archive-fill', 'bi-truck', 'bi-truck-fill', 'bi-airplane',
  'bi-airplane-fill', 'bi-car-front', 'bi-car-front-fill', 'bi-bicycle',
  'bi-graph-up', 'bi-graph-up-arrow', 'bi-graph-down', 'bi-pie-chart', 'bi-pie-chart-fill',
  'bi-bar-chart', 'bi-bar-chart-fill', 'bi-calendar', 'bi-calendar-fill', 'bi-clock',
  'bi-clock-fill', 'bi-alarm', 'bi-alarm-fill', 'bi-hourglass', 'bi-hourglass-split',
  'bi-telephone', 'bi-telephone-fill', 'bi-envelope', 'bi-envelope-fill',
  'bi-chat', 'bi-chat-fill', 'bi-chat-dots', 'bi-chat-dots-fill',
  'bi-globe', 'bi-globe2', 'bi-browser-chrome', 'bi-code', 'bi-code-slash',
  'bi-terminal', 'bi-terminal-fill', 'bi-database', 'bi-database-fill',
  'bi-server', 'bi-cloud', 'bi-cloud-fill', 'bi-download', 'bi-upload',
  'bi-arrow-up', 'bi-arrow-down', 'bi-arrow-left', 'bi-arrow-right',
  'bi-arrow-up-circle', 'bi-arrow-right-circle-fill', 'bi-check-circle', 'bi-check-circle-fill',
  'bi-search', 'bi-filter', 'bi-sliders', 'bi-sliders2', 'bi-settings',
  'bi-plus-circle', 'bi-dash-circle', 'bi-x-circle', 'bi-check-lg',
  'bi-circle-fill', 'bi-square-fill', 'bi-heart', 'bi-heart-fill', 'bi-lock', 'bi-lock-fill',
  'bi-unlock', 'bi-unlock-fill', 'bi-eye', 'bi-eye-fill', 'bi-eye-slash',
  'bi-info-circle', 'bi-info-circle-fill', 'bi-exclamation-circle', 'bi-exclamation-triangle',
  'bi-question-circle', 'bi-question-circle-fill', 'bi-person', 'bi-person-fill',
  'bi-people', 'bi-people-fill', 'bi-person-gear', 'bi-person-badge', 'bi-person-badge-fill',
  'bi-building', 'bi-building-fill', 'bi-house', 'bi-house-fill', 'bi-shop', 'bi-shop-window',
  'bi-bag', 'bi-bag-fill', 'bi-cart', 'bi-cart-fill', 'bi-credit-card', 'bi-credit-card-fill',
  'bi-cash', 'bi-cash-stack', 'bi-currency-exchange', 'bi-briefcase', 'bi-briefcase-fill',
  'bi-clipboard', 'bi-clipboard-fill', 'bi-file-earmark', 'bi-file-earmark-fill',
  'bi-file-earmark-text', 'bi-file-earmark-text-fill', 'bi-file-earmark-check',
  'bi-list-check', 'bi-list-ul', 'bi-list-ol', 'bi-check2-all', 'bi-check2-circle',
  'bi-tag', 'bi-tag-fill', 'bi-tags', 'bi-tags-fill', 'bi-bookmark', 'bi-bookmark-fill',
  'bi-flag', 'bi-flag-fill', 'bi-map', 'bi-map-fill', 'bi-geo-alt', 'bi-geo-alt-fill',
  'bi-pin-map', 'bi-pin-map-fill', 'bi-send', 'bi-send-fill', 'bi-share', 'bi-share-fill',
  'bi-recycle', 'bi-leaf', 'bi-tree', 'bi-flower1', 'bi-sun', 'bi-sun-fill',
  'bi-trophy', 'bi-trophy-fill', 'bi-medal', 'bi-patch-check', 'bi-patch-check-fill',
  'bi-infinity', 'bi-speedometer', 'bi-speedometer2', 'bi-toggles', 'bi-toggles2',
  'bi-activity', 'bi-brilliance', 'bi-stack', 'bi-layers', 'bi-layers-fill',
  'bi-grid', 'bi-grid-fill', 'bi-grid-3x3', 'bi-columns', 'bi-layout-split',
]

const filtered = computed(() => {
  const q = search.value.toLowerCase().trim()
  if (!q) return icons
  return icons.filter(i => i.toLowerCase().includes(q))
})

const select = (icon: string) => {
  emit('update:modelValue', icon)
  show.value = false
  search.value = ''
}
</script>

<template>
  <div>
    <button type="button" class="icon-picker-btn" @click="show = true">
      <i :class="`bi ${modelValue}`"></i>
      <span>{{ modelValue || 'İkon seç' }}</span>
      <i class="bi bi-chevron-down icon-picker-chevron"></i>
    </button>

    <Teleport to="body">
      <div v-if="show" class="icon-picker-modal">
        <div class="icon-picker-overlay" @click="show = false"></div>
        <div class="icon-picker-panel">
          <div class="icon-picker-header">
            <span>İkon Seç</span>
            <button type="button" class="icon-picker-close" @click="show = false">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="icon-picker-search">
            <i class="bi bi-search"></i>
            <input v-model="search" type="text" placeholder="İkon ara..." autofocus />
          </div>
          <div class="icon-picker-grid">
            <button
              v-for="icon in filtered"
              :key="icon"
              type="button"
              class="icon-picker-item"
              :class="{ selected: modelValue === icon }"
              :title="icon"
              @click="select(icon)"
            >
              <i :class="`bi ${icon}`"></i>
              <span>{{ icon.replace('bi-', '') }}</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.icon-picker-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  transition: border-color 0.15s;
}
.icon-picker-btn:hover {
  border-color: #3b82f6;
}
.icon-picker-btn span {
  flex: 1;
  text-align: left;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.icon-picker-chevron {
  font-size: 12px;
  color: #9ca3af;
}
.icon-picker-modal {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-picker-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
}
.icon-picker-panel {
  position: relative;
  background: #fff;
  border-radius: 10px;
  width: 640px;
  max-width: 95vw;
  max-height: 75vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
}
.icon-picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
  font-size: 15px;
}
.icon-picker-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  color: #6b7280;
  display: flex;
  align-items: center;
}
.icon-picker-close:hover { color: #111; }
.icon-picker-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid #e5e7eb;
  color: #9ca3af;
}
.icon-picker-search input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #374151;
}
.icon-picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: 6px;
  padding: 12px;
  overflow-y: auto;
}
.icon-picker-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 4px;
  border: 2px solid #e5e7eb;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 22px;
  color: #374151;
  transition: all 0.15s;
}
.icon-picker-item span {
  font-size: 10px;
  color: #6b7280;
  word-break: break-all;
  text-align: center;
  line-height: 1.2;
}
.icon-picker-item:hover {
  border-color: #3b82f6;
  background: #eff6ff;
}
.icon-picker-item.selected {
  border-color: #3b82f6;
  background: #3b82f6;
  color: #fff;
}
.icon-picker-item.selected span {
  color: #bfdbfe;
}
</style>
