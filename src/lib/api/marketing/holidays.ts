import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type {
  ApiSuccessResponse,
  CreateHolidayRequest,
  HolidayData,
  HolidayListData,
  UpdateHolidayRequest,
} from '@/types/api'

export type HolidaysQuery = {
  search?: string
  page?: number
  limit?: number
}

export async function fetchHolidays(params?: HolidaysQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<HolidayListData>>(
    marketingPaths.holidays,
    { params },
  )
  return data
}

export function holidaysFromResponse(response: ApiSuccessResponse<HolidayListData>) {
  return unwrapList<HolidayData>(response.data ?? undefined, 'holidays')
}

export async function createHoliday(body: CreateHolidayRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<HolidayData>>(
    marketingPaths.holidays,
    body,
  )
  return data
}

export async function updateHoliday(holidayId: string, body: UpdateHolidayRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<HolidayData>>(
    marketingPaths.holidayById(holidayId),
    body,
  )
  return data
}

export async function deleteHoliday(holidayId: string) {
  await apiClient.delete(marketingPaths.holidayById(holidayId))
}