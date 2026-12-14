import { useCallback, useEffect, useState } from 'react'
import { categoriesFromResponse, fetchCategories } from '@/lib/api/marketing/categories'
import { getApiErrorMessage } from '@/lib/api/errors'

type DemoState = {
  loading: boolean
  message: string | null
  count: number | null
  error: string | null
}

export function useCategoriesDemo() {
  const [state, setState] = useState<DemoState>({
    loading: true,
    message: null,
    count: null,
    error: null,
  })

  const load = useCallback(async () => {
    setState({ loading: true, message: null, count: null, error: null })
    try {
      const response = await fetchCategories()
      if (response.success && response.data) {
        setState({
          loading: false,
          message: response.message,
          count: categoriesFromResponse(response).length,
          error: null,
        })
      } else {
        setState({
          loading: false,
          message: null,
          count: null,
          error: response.message,
        })
      }
    } catch (err) {
      setState({
        loading: false,
        message: null,
        count: null,
        error: getApiErrorMessage(err),
      })
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return { ...state, retry: load }
}