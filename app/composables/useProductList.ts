export interface ProductListItem {
  id: string
  brand?: string | null
  category?: string | null
  title: string
  description: string
  productCode: string
  oemNumbers?: string | null
  mannCode?: string | null
  mahleCode?: string | null
  boschCode?: string | null
  ufiCode?: string | null
  image?: string | null
}

const STORAGE_KEY = 'ramscar-product-list'

const escapeHtml = (value?: string | null) =>
  String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

export const useProductList = () => {
  const items = useState<ProductListItem[]>('product-list-items', () => [])
  const initialized = useState<boolean>('product-list-initialized', () => false)

  const syncFromStorage = () => {
    if (!import.meta.client || initialized.value) return

    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        items.value = JSON.parse(raw)
      } catch {
        items.value = []
      }
    }

    initialized.value = true
  }

  const persist = () => {
    if (!import.meta.client) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const count = computed(() => items.value.length)

  const isInList = (id: string) => {
    syncFromStorage()
    return items.value.some((item) => item.id === id)
  }

  const addProduct = (product: ProductListItem) => {
    syncFromStorage()
    if (items.value.some((item) => item.id === product.id)) return
    items.value = [...items.value, product]
    persist()
  }

  const removeProduct = (id: string) => {
    syncFromStorage()
    items.value = items.value.filter((item) => item.id !== id)
    persist()
  }

  const clearList = () => {
    syncFromStorage()
    items.value = []
    persist()
  }

  const exportToExcel = () => {
    syncFromStorage()
    if (!import.meta.client || !items.value.length) return

    const rows = items.value
      .map((item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHtml(item.brand)}</td>
          <td>${escapeHtml(item.category)}</td>
          <td>${escapeHtml(item.title)}</td>
          <td>${escapeHtml(item.productCode)}</td>
          <td>${escapeHtml(item.oemNumbers)}</td>
          <td>${escapeHtml(item.mannCode)}</td>
          <td>${escapeHtml(item.mahleCode)}</td>
          <td>${escapeHtml(item.boschCode)}</td>
          <td>${escapeHtml(item.ufiCode)}</td>
          <td>${escapeHtml(item.description)}</td>
        </tr>
      `)
      .join('')

    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head>
          <meta charset="UTF-8" />
        </head>
        <body>
          <table border="1">
            <thead>
              <tr>
                <th>#</th>
                <th>Marka</th>
                <th>Kategori</th>
                <th>Ürün Adı</th>
                <th>Ürün Kodu</th>
                <th>OEM</th>
                <th>Mann Kod</th>
                <th>Mahle Kod</th>
                <th>Bosch Kod</th>
                <th>UFI Kod</th>
                <th>Açıklama</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>
    `.trim()

    const blob = new Blob([`\ufeff${html}`], {
      type: 'application/vnd.ms-excel;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const today = new Date().toISOString().slice(0, 10)
    const link = document.createElement('a')
    link.href = url
    link.download = `ramscar-listem-${today}.xls`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (import.meta.client) {
    syncFromStorage()
  }

  return {
    items,
    count,
    syncFromStorage,
    isInList,
    addProduct,
    removeProduct,
    clearList,
    exportToExcel,
  }
}
