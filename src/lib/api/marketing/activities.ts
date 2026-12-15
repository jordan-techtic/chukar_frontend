import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type {
  ActivityData,
  ActivityListData,
  ApiSuccessResponse,
  CreateActivityRequest,
  UpdateActivityRequest,
} from '@/types/api'

export type ActivitiesQuery = {
  search?: string
  page?: number
  limit?: number
}

export async function fetchActivities(params?: ActivitiesQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<ActivityListData>>(
    marketingPaths.activities,
    { params },
  )
  return data
}

export function activitiesFromResponse(response: ApiSuccessResponse<ActivityListData>) {
  return unwrapList<ActivityData>(response.data ?? undefined, 'activities')
}

export async function createActivity(body: CreateActivityRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<ActivityData>>(
    marketingPaths.activities,
    body,
  )
  return data
}

export async function updateActivity(activityId: string, body: UpdateActivityRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<ActivityData>>(
    marketingPaths.activityById(activityId),
    body,
  )
  return data
}

export async function deleteActivity(activityId: string) {
  await apiClient.delete(marketingPaths.activityById(activityId))
}