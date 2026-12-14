import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type {
  ApiSuccessResponse,
  CreateEventRequest,
  EventData,
  EventListData,
  UpdateEventRequest,
} from '@/types/api'

export type EventsQuery = {
  start_date?: string
  end_date?: string
  search?: string
  page?: number
  limit?: number
  sort?: 'start_date' | 'title' | 'created_at' | 'end_date'
}

export async function fetchEvents(params?: EventsQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<EventListData>>(marketingPaths.events, {
    params,
  })
  return data
}

export function eventsFromResponse(response: ApiSuccessResponse<EventListData>) {
  return unwrapList<EventData>(response.data ?? undefined, 'events')
}

export async function createEvent(body: CreateEventRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<EventData>>(
    marketingPaths.events,
    body,
  )
  return data
}

export async function updateEvent(eventId: string, body: UpdateEventRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<EventData>>(
    marketingPaths.eventById(eventId),
    body,
  )
  return data
}

export async function deleteEvent(eventId: string) {
  await apiClient.delete(marketingPaths.eventById(eventId))
}