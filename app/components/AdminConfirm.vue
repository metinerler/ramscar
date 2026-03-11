<script setup lang="ts">
const { confirmOpen, confirmOptions, answer } = useConfirm()

const cfg = computed(() => {
  const t = confirmOptions.value.type ?? 'danger'
  return {
    danger:  { confirmColor: '#dc2626', confirmBg: '#fff1f2', confirmBorder: '#dc2626', icon: 'bi-exclamation-triangle-fill', iconColor: '#dc2626' },
    success: { confirmColor: '#16a34a', confirmBg: '#f0fdf4', confirmBorder: '#16a34a', icon: 'bi-check-circle-fill',         iconColor: '#16a34a' },
    warning: { confirmColor: '#d97706', confirmBg: '#fffbeb', confirmBorder: '#d97706', icon: 'bi-exclamation-circle-fill',   iconColor: '#d97706' },
  }[t]
})
</script>

<template>
  <Teleport to="body">
    <Transition name="confirm-overlay">
      <div v-if="confirmOpen" class="confirm-overlay" @click.self="answer(false)">
        <Transition name="confirm-modal">
          <div v-if="confirmOpen" class="confirm-modal">
            <div v-if="cfg" class="confirm-icon-wrap">
              <i :class="`bi ${cfg.icon}`" :style="{ color: cfg.iconColor }"></i>
            </div>
            <div class="confirm-title">{{ confirmOptions.title }}</div>
            <div v-if="confirmOptions.message" class="confirm-message">{{ confirmOptions.message }}</div>
            <div class="confirm-actions">
              <button class="confirm-btn confirm-btn-cancel" @click="answer(false)">
                <i class="bi bi-x" style="color:#dc2626"></i>
                {{ confirmOptions.cancelText ?? 'İptal' }}
              </button>
              <button
                class="confirm-btn confirm-btn-confirm"
                :style="cfg ? { borderColor: cfg.confirmBorder, color: cfg.confirmColor, background: cfg.confirmBg } : {}"
                @click="answer(true)"
              >
                <i class="bi bi-check" :style="cfg ? { color: cfg.confirmColor } : {}"></i>
                {{ confirmOptions.confirmText ?? 'Evet, devam et' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99998;
  padding: 1rem;
}

.confirm-modal {
  background: #fff;
  border-radius: 18px;
  padding: 2rem 1.75rem 1.5rem;
  max-width: 380px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,0.18);
  text-align: center;
}

.confirm-icon-wrap {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  line-height: 1;
}

.confirm-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.4rem;
}

.confirm-message {
  font-size: 0.86rem;
  color: #64748b;
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.confirm-title + .confirm-actions {
  margin-top: 1.5rem;
}

.confirm-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 1.5rem;
}

.confirm-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0.55rem 1.2rem;
  border-radius: 10px;
  border: 1.5px solid #e5e7eb;
  background: #fff;
  font-size: 0.87rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  color: #374151;
}
.confirm-btn:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.confirm-btn-cancel:hover { border-color: #dc2626; color: #dc2626; background: #fff1f2; }
.confirm-btn-confirm { font-weight: 700; }

/* Transitions */
.confirm-overlay-enter-from  { opacity: 0; }
.confirm-overlay-enter-active { transition: opacity 0.2s ease; }
.confirm-overlay-leave-to    { opacity: 0; }
.confirm-overlay-leave-active { transition: opacity 0.2s ease; }

.confirm-modal-enter-from  { opacity: 0; transform: scale(0.88) translateY(16px); }
.confirm-modal-enter-active { transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1); }
.confirm-modal-leave-to    { opacity: 0; transform: scale(0.92) translateY(8px); }
.confirm-modal-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
</style>
