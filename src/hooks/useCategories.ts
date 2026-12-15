import { useCallback, useEffect, useState } from 'react'
import { categoriesFromResponse, createCategory, fetchCategories } from '@/lib/api/marketing/categories'
import { getApiErrorMessage } from '@/lib/api/errors'
import type { CategoryData, CreateCategoryRequest } from '@/types/api'

type CategoriesState = {
  loading: boolean
  data: CategoryData[]
  error: string | null
}

export function useCategories() {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const [state, setState] = useState<CategoriesState>({
    loading: true,
    data: [],
    error: null,
  })

  useEffect(() => {
    const handle = window.setTimeout(() => setDebouncedSearch(search), 300)
    return () => window.clearTimeout(handle)
  }, [search])

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }))
    try {
      const response = await fetchCategories({
        search: debouncedSearch || undefined,
        page: 1,
        limit: 20,
      })
      setState({
        loading: false,
        data: categoriesFromResponse(response),
        error: response.success ? null : response.message,
      })
    } catch (err) {
      setState({
        loading: false,
        data: [],
        error: getApiErrorMessage(err),
      })
    }
  }, [debouncedSearch])

  useEffect(() => {
    void load()
  }, [load])

  const create = useCallback(
    async (body: CreateCategoryRequest) => {
      setCreating(true)
      try {
        await createCategory(body)
        await load()
      } finally {
        setCreating(false)
      }
    },
    [load],
  )

  return { ...state, retry: load, search, setSearch, creating, create }
}
