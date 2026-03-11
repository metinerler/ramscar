export interface ConfirmOptions {
  title: string
  message?: string
  confirmText?: string
  cancelText?: string
  type?: 'danger' | 'success' | 'warning'
}

const open    = ref(false)
const options = ref<ConfirmOptions>({ title: '' })
let   _resolve: ((v: boolean) => void) | null = null

export function useConfirm() {
  function confirm(opts: ConfirmOptions | string): Promise<boolean> {
    options.value = typeof opts === 'string' ? { title: opts } : opts
    open.value    = true
    return new Promise(r => { _resolve = r })
  }

  function answer(val: boolean) {
    _resolve?.(val)
    _resolve    = null
    open.value  = false
  }

  return { confirmOpen: open, confirmOptions: options, confirm, answer }
}
