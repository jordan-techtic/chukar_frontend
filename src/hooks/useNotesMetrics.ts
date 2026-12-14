import { useCallback, useEffect, useState } from 'react'
import { fetchNotes } from '@/lib/api/marketing/notes'
import { getApiErrorMessage } from '@/lib/api/errors'
import type { NoteListData } from '@/types/api'
import { toast } from 'sonner'

type MetricsState = {
  loading: boolean
  data: NoteListData | null
  error: string | null
}

export function useNotesMetrics() {
  const [state, setState] = useState<MetricsState>({
    loading: true,
    data: null,
    error: null,
  })

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const response = await fetchNotes({ page: 1, limit: 20 })
      if (response.success && response.data) {
        setState({ loading: false, data: response.data, error: null })
      } else {
        setState({ loading: false, data: null, error: response.message })
        toast.error(response.message)
      }
    } catch (err) {
      const message = getApiErrorMessage(err)
      setState({ loading: false, data: null, error: message })
      toast.error(message)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return { ...state, retry: load }
}