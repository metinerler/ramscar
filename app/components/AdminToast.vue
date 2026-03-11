<script setup lang="ts">
const { toasts, remove } = useToast()

const cfg: Record<string, { icon: string; bg: string; border: string; color: string }> = {
  success: { icon: 'bi-check-lg',        bg: '#f0fdf4', border: '#16a34a', color: '#16a34a' },
  danger:  { icon: 'bi-x-lg',            bg: '#fff1f2', border: '#dc2626', color: '#dc2626' },
  warning: { icon: 'bi-exclamation-lg',  bg: '#fffbeb', border: '#d97706', color: '#d97706' },
  info:    { icon: 'bi-info-lg',         bg: '#eff6ff', border: '#2563eb', color: '#2563eb' },
}
function c(type: string) { return cfg[type] ?? cfg['info']! }
</script>

<template>
  <Teleport to="body">
    <div class="toast-container">
      <TransitionGroup name="toast" tag="div">
        <div
          v-for="t in toasts"
          :key="t.id"
          class="toast-item"
          :style="{ background: c(t.type).bg, borderColor: c(t.type).border }"
        >
          <div class="toast-icon-badge" :style="{ background: c(t.type).border }">
            <i :class="`bi ${c(t.type).icon}`"></i>
          </div>
          <div class="toast-body">
            <div class="toast-title" :style="{ color: c(t.type).color }">{{ t.title }}</div>
            <div v-if="t.message" class="toast-msg">{{ t.message }}</div>
          </div>
          <button class="toast-close" @click="remove(t.id)" :style="{ color: c(t.type).color }">
            <i class="bi bi-x"></i>
          </button>
          <div class="toast-progress" :style="{ background: c(t.type).border }"></div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style>
.toast-container {
  position: fixed;
  top: 1.5rem;
  left: 1.5rem;
  z-index: 99999;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  pointer-events: none;
}

.toast-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 280px;
  max-width: 380px;
  padding: 0.85rem 0.85rem 1.2rem 0.85rem;
  border-radius: 14px;
  border: 1.5px solid;
  box-shadow: 0 4px 20px rgba(0,0,0,0.10);
  pointer-events: auto;
  overflow: hidden;
}

.toast-icon-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 0.9rem;
  flex-shrink: 0;
}

.toast-body { flex: 1; min-width: 0; }
.toast-title { font-weight: 700; font-size: 0.87rem; line-height: 1.3; }
.toast-msg   { font-size: 0.78rem; color: #64748b; margin-top: 2px; }

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 0 2px;
  line-height: 1;
  flex-shrink: 0;
  opacity: 0.7;
}
.toast-close:hover { opacity: 1; }

.toast-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  border-radius: 0 0 14px 14px;
  animation: toast-progress 4.2s linear forwards;
}
@keyframes toast-progress {
  from { width: 100%; }
  to   { width: 0%; }
}

/* TransitionGroup animations — slide from left */
.toast-enter-from  { opacity: 0; transform: translateX(-110%); }
.toast-enter-active { transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1); }
.toast-leave-to    { opacity: 0; transform: translateX(-110%); }
.toast-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.toast-move        { transition: transform 0.3s ease; }
</style>
