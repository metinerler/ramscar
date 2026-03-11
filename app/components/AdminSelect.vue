<script setup lang="ts">
export type SelectOption = string | { value: string; label: string }

const props = defineProps<{
  modelValue?: string | null
  options: SelectOption[]
  placeholder?: string
  label?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [val: string | null] }>()

const open = ref(false)
const el   = ref<HTMLElement>()

function getVal(opt: SelectOption) { return typeof opt === 'string' ? opt : opt.value }
function getLbl(opt: SelectOption) { return typeof opt === 'string' ? opt : opt.label }

const selectedLabel = computed(() => {
  if (!props.modelValue) return null
  const found = props.options.find(o => getVal(o) === props.modelValue)
  return found ? getLbl(found) : props.modelValue
})

function pick(opt: SelectOption) {
  emit('update:modelValue', getVal(opt))
  open.value = false
}

function onClickOutside(e: MouseEvent) {
  if (open.value && el.value && !el.value.contains(e.target as Node)) {
    open.value = false
  }
}
onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div ref="el" class="asel-wrap">
    <label v-if="label" class="asel-label">{{ label }}</label>
    <div class="asel-input" :class="{ 'asel-open': open }" @click="open = !open">
      <span :class="selectedLabel ? 'asel-val' : 'asel-placeholder'">
        {{ selectedLabel ?? (placeholder ?? 'Seçin') }}
      </span>
      <i :class="`bi ${open ? 'bi-chevron-up' : 'bi-chevron-down'} asel-arrow`"></i>
    </div>

    <Transition name="asel-drop">
      <div v-if="open" class="asel-dropdown">
        <button
          v-for="opt in options"
          :key="getVal(opt)"
          class="asel-option"
          :class="{ 'asel-option-active': modelValue === getVal(opt) }"
          @click.stop="pick(opt)"
        >
          <span>{{ getLbl(opt) }}</span>
          <i v-if="modelValue === getVal(opt)" class="bi bi-check2 asel-check"></i>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.asel-wrap  { position: relative; width: 100%; }
.asel-label { display: block; font-size: 0.78rem; font-weight: 600; color: #374151; margin-bottom: 5px; }

.asel-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border: 1.5px solid #d1d5db;
  border-radius: 10px;
  padding: 0.55rem 0.75rem;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.15s;
  user-select: none;
}
.asel-input:hover, .asel-open { border-color: #c1121f; }
.asel-val         { font-size: 0.87rem; color: #1e293b; flex: 1; }
.asel-placeholder { font-size: 0.87rem; color: #9ca3af; flex: 1; }
.asel-arrow       { font-size: 0.72rem; color: #94a3b8; flex-shrink: 0; transition: color 0.15s; }
.asel-open .asel-arrow { color: #c1121f; }

.asel-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 9999;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.13);
  overflow: hidden;
  max-height: 220px;
  overflow-y: auto;
}

.asel-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.65rem 1rem;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  font-size: 0.87rem;
  color: #374151;
  transition: background 0.1s;
  border-bottom: 1px solid #f8fafc;
}
.asel-option:last-child    { border-bottom: none; }
.asel-option:hover         { background: #f8fafc; }
.asel-option-active        { color: #c1121f; font-weight: 600; background: #fff1f2; }
.asel-check                { color: #c1121f; font-size: 0.85rem; }

/* Drop animation */
.asel-drop-enter-from  { opacity: 0; transform: translateY(-6px) scale(0.97); }
.asel-drop-enter-active { transition: opacity 0.15s ease, transform 0.18s ease; }
.asel-drop-leave-to    { opacity: 0; transform: translateY(-4px); }
.asel-drop-leave-active { transition: opacity 0.12s ease, transform 0.12s ease; }
</style>
