<template>
  <component
    :is="tag"
    :href="href"
    :to="to"
    :class="['btn-custom', `rc-btn--${variant}`, `rc-btn--${size}`, { 'btn-block': block }]"
    :type="type"
    @click="$emit('click')"
  >
    <i v-if="leftIcon" :class="['btn-glyph', 'btn-glyph-left', leftIcon]"></i>
    <span class="btn-text">
      <slot>{{ labelText }}</slot>
    </span>
    <i v-if="resolvedRightIcon" :class="['btn-glyph', 'btn-glyph-right', resolvedRightIcon]"></i>
  </component>
</template>

<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

interface Props {
  text?: string
  label?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'minimal'
  size?: 'sm' | 'md' | 'lg'
  icon?: 'arrow' | 'none'
  leftIcon?: string
  rightIcon?: string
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
  block: false,
  text: '',
  label: '',
  leftIcon: '',
  rightIcon: '',
})

const tag = computed(() => {
  if (props.href) return 'a'
  if (props.to) return resolveComponent('NuxtLink')
  return 'button'
})

const labelText = computed(() => props.label || props.text)
const resolvedRightIcon = computed(() => {
  if (props.rightIcon) return props.rightIcon
  return props.icon === 'arrow' ? 'bi bi-arrow-right-short' : ''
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
  gap: 0.42rem;
  min-height: 48px;
  padding: 0 1rem;
  border: 1px solid #dce2ea;
  border-radius: 12px;
  background: #ffffff;
  font-weight: 800;
  text-decoration: none;
  line-height: 1;
  white-space: nowrap;
  color: #1f2937;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
  cursor: pointer;
  font-family: inherit;
}

.btn-custom.rc-btn--sm {
  min-height: 42px;
  padding: 0 0.9rem;
  font-size: 0.8rem;
}

.btn-custom.rc-btn--md {
  font-size: 0.88rem;
}

.btn-custom.rc-btn--lg {
  min-height: 52px;
  padding: 0 1.2rem;
  font-size: 0.94rem;
}

.rc-btn--primary {
  background: #ffffff;
  border-color: #dce2ea;
  color: #1f2937;
}

.rc-btn--primary:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}

.rc-btn--secondary {
  background: #ffffff;
  border-color: #dce2ea;
  color: #1f2937;
}

.rc-btn--secondary:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}

.rc-btn--ghost {
  background: #ffffff;
  border-color: #dce2ea;
  color: #1f2937;
}

.rc-btn--ghost:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}

.rc-btn--outline {
  background: #ffffff;
  color: #1f2937;
  border-color: #dce2ea;
}

.rc-btn--outline:hover {
  background: #fdf2f4;
  border-color: #efb7bf;
  color: #c1121f;
}

.rc-btn--minimal {
  background: transparent;
  color: #1a1a1a;
  border: none;
  padding: 0;
  border-radius: 0;
  min-height: auto;
  font-weight: 700;
  text-decoration: underline;
}

.rc-btn--minimal:hover {
  color: #c1121f;
}

.btn-block {
  width: 100%;
}

.btn-text {
  white-space: nowrap;
}

.btn-glyph {
  font-size: 0.98em;
  line-height: 1;
}

.btn-glyph-right {
  font-size: 1.05em;
}
</style>
