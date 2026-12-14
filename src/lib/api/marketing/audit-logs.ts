import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type { ApiSuccessResponse, AuditLogData, AuditLogListData } from '@/types/api'

export type AuditLogsQuery = {
  start_date?: string
  end_date?: string
  page?: number
  limit?: number
}

export async function fetchAuditLogs(params?: AuditLogsQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<AuditLogListData>>(
    marketingPaths.auditLogs,
    { params },
  )
  return data
}

export function auditLogsFromResponse(response: ApiSuccessResponse<AuditLogListData>) {
  return unwrapList<AuditLogData>(response.data ?? undefined, 'logs')
}