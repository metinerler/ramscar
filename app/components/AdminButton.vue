<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'danger' | 'outline' | 'ghost' | 'success'
  size?: 'sm' | 'md'
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  to?: string
  href?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'outline',
  size: 'md',
  loading: false,
  disabled: false,
  type: 'button',
})

const tag = computed(() => {
  if (props.href) return 'a'
  if (props.to) return resolveComponent('NuxtLink')
  return 'button'
})

const classes = computed(() => [
  'adm-btn',
  `adm-btn--${props.variant}`,
  props.size === 'sm' ? 'adm-btn--sm' : '',
  props.loading ? 'adm-btn--loading' : '',
])
</script>

<template>
  <component
    :is="tag"
    :href="href"
    :to="to"
    :type="tag === 'button' ? type : undefined"
    :disabled="disabled || loading"
    :class="classes"
  >
    <span v-if="loading" class="adm-btn__spinner"></span>
    <slot v-else></slot>
  </component>
</template>

<style scoped>
.adm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.38rem;
  padding: 0.5rem 1.1rem;
  font-size: 0.84rem;
  font-weight: 600;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  background: #ffffff;
  color: #374151;
  cursor: pointer;
  transition: background 0.18s, border-color 0.18s, color 0.18s;
  text-decoration: none;
  white-space: nowrap;
  font-family: inherit;
  line-height: 1;
}

.adm-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Primary — olumlu/kaydet → kırmızı hover (marka rengi) */
.adm-btn--primary {
  border-color: #e2e8f0;
  color: #374151;
  background: #ffffff;
}
.adm-btn--primary:not(:disabled):hover {
  background: #fff1f2;
  border-color: #c1121f;
  color: #c1121f;
}

/* Success — yeşil hover */
.adm-btn--success {
  border-color: #e2e8f0;
  color: #374151;
  background: #ffffff;
}
.adm-btn--success:not(:disabled):hover {
  background: #f0fdf4;
  border-color: #22c55e;
  color: #16a34a;
}

/* Danger — olumsuz/sil → kırmızı hover */
.adm-btn--danger {
  border-color: #e2e8f0;
  color: #374151;
  background: #ffffff;
}
.adm-btn--danger:not(:disabled):hover {
  background: #fef2f2;
  border-color: #f87171;
  color: #dc2626;
}

/* Outline — nötr */
.adm-btn--outline {
  border-color: #e2e8f0;
  color: #374151;
  background: #ffffff;
}
.adm-btn--outline:not(:disabled):hover {
  background: #f8fafc;
  border-color: #94a3b8;
  color: #1e293b;
}

/* Ghost — arka plansız */
.adm-btn--ghost {
  border-color: transparent;
  background: transparent;
  color: #64748b;
}
.adm-btn--ghost:not(:disabled):hover {
  background: #f1f5f9;
  border-color: transparent;
  color: #1e293b;
}

/* Small */
.adm-btn--sm {
  padding: 0.3rem 0.7rem;
  font-size: 0.78rem;
  border-radius: 8px;
}

/* Loading spinner */
.adm-btn__spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: adm-spin 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes adm-spin {
  to { transform: rotate(360deg); }
}
</style>
