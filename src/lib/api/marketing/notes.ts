import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type { ApiSuccessResponse, NoteData, NoteListData } from '@/types/api'

export type NotesQuery = {
  search?: string
  page?: number
  limit?: number
}

export async function fetchNotes(params?: NotesQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<NoteListData>>(
    marketingPaths.notes,
    { params },
  )
  return data
}

export function notesFromResponse(response: ApiSuccessResponse<NoteListData>) {
  return unwrapList<NoteData>(response.data ?? undefined, 'notes')
}