import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type { ActivityData, ApiSuccessResponse, CreateActivityTypeRequest } from '@/types/api'

export async function createActivityType(body: CreateActivityTypeRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<ActivityData>>(
    marketingPaths.activityTypes,
    body,
  )
  return data
}