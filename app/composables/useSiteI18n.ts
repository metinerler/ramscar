import tr from '../locales/tr'
import en from '../locales/en'

type Locale = 'tr' | 'en'

const messages = { tr, en } as const
const STORAGE_KEY = 'ramscar_locale'

function getValue(obj: any, path: string) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
}

export function useSiteI18n() {
  const locale = useState<Locale>('site-locale', () => 'tr')

  const t = <T = string>(path: string): T => {
    const active = getValue(messages[locale.value], path)
    if (active !== undefined) return active as T
    return getValue(messages.tr, path) as T
  }

  const setLocale = (next: Locale) => {
    locale.value = next
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, next)
      document.documentElement.lang = next
    }
  }

  const initLocale = () => {
    if (!import.meta.client) return
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null
    if (stored === 'tr' || stored === 'en') {
      locale.value = stored
    }
    document.documentElement.lang = locale.value
  }

  return {
    locale,
    t,
    setLocale,
    initLocale,
  }
}
