export function useAdminPagination<T>(items: Ref<T[]>, defaultPerPage = 10) {
  const currentPage = ref(1)
  const perPage = ref(defaultPerPage)

  const totalItems = computed(() => items.value.length)
  const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / perPage.value)))

  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * perPage.value
    return items.value.slice(start, start + perPage.value)
  })

  const pageNumbers = computed(() => {
    const pages: (number | '...')[] = []
    const total = totalPages.value
    const current = currentPage.value

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i)
    } else {
      pages.push(1)
      if (current > 3) pages.push('...')
      for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
        pages.push(i)
      }
      if (current < total - 2) pages.push('...')
      pages.push(total)
    }
    return pages
  })

  const goToPage = (page: number) => {
    currentPage.value = Math.max(1, Math.min(page, totalPages.value))
  }

  const startIndex = computed(() => totalItems.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1)
  const endIndex = computed(() => Math.min(currentPage.value * perPage.value, totalItems.value))

  watch(perPage, () => { currentPage.value = 1 })
  watch(items, () => {
    if (currentPage.value > totalPages.value) currentPage.value = totalPages.value
  })

  return {
    currentPage,
    perPage,
    totalItems,
    totalPages,
    paginatedItems,
    pageNumbers,
    goToPage,
    startIndex,
    endIndex,
  }
}
