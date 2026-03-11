<script setup lang="ts">
const props = defineProps<{
  modelValue?: string | null
  placeholder?: string
  label?: string
  minDate?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [val: string | null] }>()

const TR_MONTHS   = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık']
const TR_DAYS     = ['Pz','Sa','Ça','Pe','Cu','Cm','Pa']

const open   = ref(false)
const el     = ref<HTMLElement>()

const today  = new Date()
const viewY  = ref(props.modelValue ? new Date(props.modelValue).getFullYear() : today.getFullYear())
const viewM  = ref(props.modelValue ? new Date(props.modelValue).getMonth()     : today.getMonth())

const selected = computed(() => props.modelValue ? new Date(props.modelValue) : null)

function displayValue() {
  if (!selected.value) return ''
  const d = selected.value
  return `${d.getDate()} ${TR_MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

function prevMonth() {
  if (viewM.value === 0) { viewM.value = 11; viewY.value-- }
  else viewM.value--
}
function nextMonth() {
  if (viewM.value === 11) { viewM.value = 0; viewY.value++ }
  else viewM.value++
}

const calendarDays = computed(() => {
  const first  = new Date(viewY.value, viewM.value, 1)
  const last   = new Date(viewY.value, viewM.value + 1, 0)
  const startDow = (first.getDay() + 6) % 7  // Mon=0
  const cells: { date: Date; curMonth: boolean }[] = []

  for (let i = startDow - 1; i >= 0; i--) {
    cells.push({ date: new Date(viewY.value, viewM.value, -i), curMonth: false })
  }
  for (let d = 1; d <= last.getDate(); d++) {
    cells.push({ date: new Date(viewY.value, viewM.value, d), curMonth: true })
  }
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    cells.push({ date: new Date(viewY.value, viewM.value + 1, d), curMonth: false })
  }
  return cells
})

function isToday(d: Date)    { return d.toDateString() === today.toDateString() }
function isSelected(d: Date) { return selected.value ? d.toDateString() === selected.value.toDateString() : false }
function isDisabled(d: Date) {
  if (!props.minDate) return false
  return d < new Date(props.minDate)
}

function pick(d: Date) {
  if (isDisabled(d)) return
  const iso = d.toISOString().split('T')[0] ?? `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  emit('update:modelValue', iso)
  open.value = false
}

function clear() {
  emit('update:modelValue', null)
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
  <div ref="el" class="adp-wrap">
    <label v-if="label" class="adp-label">{{ label }}</label>
    <div class="adp-input" :class="{ 'adp-open': open }" @click="open = !open">
      <i class="bi bi-calendar3 adp-cal-icon"></i>
      <span :class="selected ? 'adp-val' : 'adp-placeholder'">
        {{ selected ? displayValue() : (placeholder ?? 'Tarih Seçin..') }}
      </span>
      <button v-if="selected" class="adp-clear" @click.stop="clear">
        <i class="bi bi-x"></i>
      </button>
    </div>

    <Transition name="adp-drop">
      <div v-if="open" class="adp-dropdown">
        <div class="adp-arrow"></div>

        <div class="adp-header">
          <button class="adp-nav" @click.stop="prevMonth"><i class="bi bi-chevron-left"></i></button>
          <div class="adp-header-labels">
            <span class="adp-month">{{ TR_MONTHS[viewM] }}</span>
            <span class="adp-year">{{ viewY }}</span>
          </div>
          <button class="adp-nav" @click.stop="nextMonth"><i class="bi bi-chevron-right"></i></button>
        </div>

        <div class="adp-grid">
          <div v-for="day in TR_DAYS" :key="day" class="adp-dow">{{ day }}</div>
          <div class="adp-divider"></div>
          <button
            v-for="(cell, i) in calendarDays"
            :key="i"
            class="adp-day"
            :class="{
              'adp-other':    !cell.curMonth,
              'adp-today':    isToday(cell.date) && !isSelected(cell.date),
              'adp-selected': isSelected(cell.date),
              'adp-disabled': isDisabled(cell.date),
            }"
            @click.stop="pick(cell.date)"
          >{{ cell.date.getDate() }}</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.adp-wrap    { position: relative; width: 100%; }
.adp-label   { display: block; font-size: 0.78rem; font-weight: 600; color: #374151; margin-bottom: 5px; }

.adp-input {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1.5px solid #d1d5db;
  border-radius: 10px;
  padding: 0.55rem 0.75rem;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.15s;
  user-select: none;
}
.adp-input:hover, .adp-open { border-color: #c1121f; }
.adp-cal-icon { color: #94a3b8; font-size: 0.95rem; flex-shrink: 0; }
.adp-val      { flex: 1; font-size: 0.87rem; color: #1e293b; }
.adp-placeholder { flex: 1; font-size: 0.87rem; color: #9ca3af; }
.adp-clear    { margin-left: auto; background: none; border: none; cursor: pointer; color: #94a3b8; font-size: 0.95rem; padding: 0; line-height: 1; }
.adp-clear:hover { color: #dc2626; }

.adp-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  z-index: 9999;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.14);
  padding: 1rem;
  min-width: 280px;
}
.adp-arrow {
  position: absolute;
  top: -6px;
  left: 22px;
  width: 12px;
  height: 12px;
  background: #fff;
  transform: rotate(45deg);
  border-top: 1.5px solid #f1f5f9;
  border-left: 1.5px solid #f1f5f9;
  border-radius: 2px 0 0 0;
}

.adp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.85rem;
}
.adp-header-labels { display: flex; gap: 8px; align-items: baseline; }
.adp-month { font-weight: 700; font-size: 1rem; color: #1e4080; }
.adp-year  { font-weight: 700; font-size: 1rem; color: #1e4080; }
.adp-nav   { background: none; border: none; cursor: pointer; color: #1e4080; font-size: 0.85rem; padding: 4px 8px; border-radius: 6px; }
.adp-nav:hover { background: #f1f5f9; }

.adp-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
.adp-dow {
  text-align: center;
  font-size: 0.72rem;
  font-weight: 700;
  color: #94a3b8;
  padding: 4px 0;
}
.adp-divider {
  grid-column: 1 / -1;
  height: 1px;
  background: #f1f5f9;
  margin: 2px 0;
}
.adp-day {
  text-align: center;
  font-size: 0.82rem;
  padding: 6px 2px;
  border: 1.5px solid transparent;
  border-radius: 8px;
  background: none;
  cursor: pointer;
  color: #374151;
  transition: all 0.12s;
}
.adp-day:hover:not(.adp-disabled)    { background: #f1f5f9; }
.adp-other                            { color: #c4cdd6; }
.adp-today                            { border-color: #1e4080; font-weight: 700; color: #1e4080; }
.adp-selected                         { background: #c1121f !important; border-color: #c1121f !important; color: #fff !important; font-weight: 700; }
.adp-disabled                         { opacity: 0.35; cursor: not-allowed; }

/* Drop animation */
.adp-drop-enter-from  { opacity: 0; transform: translateY(-6px) scale(0.97); }
.adp-drop-enter-active { transition: opacity 0.18s ease, transform 0.2s ease; }
.adp-drop-leave-to    { opacity: 0; transform: translateY(-4px) scale(0.97); }
.adp-drop-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
</style>
