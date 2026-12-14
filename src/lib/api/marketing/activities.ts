import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type { ActivityData, ApiSuccessResponse, UpdateActivityRequest } from '@/types/api'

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