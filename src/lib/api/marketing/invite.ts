import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type { ApiSuccessResponse, InviteTeamMemberRequest, UserData } from '@/types/api'

export async function createInvite(body: InviteTeamMemberRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<UserData>>(marketingPaths.invite, body)
  return data
}