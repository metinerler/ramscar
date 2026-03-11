export type ToastType = 'success' | 'danger' | 'warning' | 'info'

export interface Toast {
  id: number
  title: string
  message?: string
  type: ToastType
}

let _nextId = 0
const toasts = ref<Toast[]>([])

export function useToast() {
  function add(title: string, type: ToastType = 'info', message?: string) {
    const id = ++_nextId
    toasts.value.push({ id, title, type, message })
    setTimeout(() => remove(id), 4200)
  }

  function remove(id: number) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  return {
    toasts,
    success: (title: string, message?: string) => add(title, 'success', message),
    danger:  (title: string, message?: string) => add(title, 'danger',  message),
    warning: (title: string, message?: string) => add(title, 'warning', message),
    info:    (title: string, message?: string) => add(title, 'info',    message),
    remove,
  }
}
