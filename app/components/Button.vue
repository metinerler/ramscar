<template>
  <component
    :is="tag"
    :href="href"
    :to="to"
    :class="['btn-custom', `btn-${variant}`, { 'btn-block': block }]"
    :type="type"
    @click="$emit('click')"
  >
    <span v-if="icon === 'arrow'" class="btn-icon">→</span>
    <span class="btn-text">{{ text }}</span>
  </component>
</template>

<script setup lang="ts">
interface Props {
  text: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'minimal'
  size?: 'sm' | 'md' | 'lg'
  icon?: 'arrow' | 'none'
  href?: string
  to?: string
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  icon: 'none',
  type: 'button',
  block: false
})

const tag = computed(() => {
  if (props.href) return 'a'
  if (props.to) return 'NuxtLink'
  return 'button'
})

defineEmits<{
  click: []
}>()
</script>

<style scoped>
.btn-custom {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  text-decoration: none;
  border: none;
  border-radius: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
  font-family: inherit;
}

/* Sizes */
.btn-custom {
  padding: 8px 20px;
  font-size: 0.9rem;
}

.btn-custom.btn-sm {
  padding: 6px 16px;
  font-size: 0.85rem;
}

.btn-custom.btn-lg {
  padding: 12px 28px;
  font-size: 1rem;
}

/* Variants */
/* Primary - Dark button */
.btn-primary {
  background: #3d3d3d;
  color: white;
}

.btn-primary:hover {
  background: #1a1a1a;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary:active {
  transform: translateY(0);
}

/* Secondary - Light gray button (Detayları Gör style) */
.btn-secondary {
  background: #f0f0f0;
  color: #1a1a1a;
}

.btn-secondary:hover {
  background: #e0e0e0;
  color: #000;
  transform: translateX(3px);
}

/* Ghost - Transparent with border */
.btn-ghost {
  background: transparent;
  color: #1a1a1a;
  border: 2px solid #1a1a1a;
}

.btn-ghost:hover {
  background: #1a1a1a;
  color: white;
}

/* Outline - Transparent with light border */
.btn-outline {
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-outline:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Minimal - Underline style */
.btn-minimal {
  background: transparent;
  color: #1a1a1a;
  text-decoration: underline;
  padding: 4px 0;
  border-radius: 0;
}

.btn-minimal:hover {
  color: #666;
}

/* Block button */
.btn-block {
  width: 100%;
}

/* Icon */
.btn-icon {
  display: inline-block;
  font-weight: 600;
}

/* For secondary buttons with arrow, keep it pointing right */
.btn-secondary .btn-icon {
  transform: none;
}

.btn-text {
  white-space: nowrap;
}

/* Link styles */
a.btn-custom {
  display: inline-flex;
  text-decoration: none;
}

a.btn-custom:hover {
  text-decoration: none;
}
</style>
