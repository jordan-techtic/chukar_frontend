import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { setAuthSession } from '@/lib/auth'
import type {
  ApiSuccessResponse,
  PatchProfilePasswordRequest,
  TokenPairData,
  UpdateProfileRequest,
  UserData,
} from '@/types/api'

/** PUT /api/v1/marketing-team-member/profile — first_name, last_name, email, phone_number, bio. */
export async function updateProfile(body: UpdateProfileRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<UserData>>(
    marketingPaths.profile,
    body,
  )
  return data
}

/** PATCH /api/v1/marketing-team-member/profile/password — current_password, new_password, confirm_password. */
export async function patchProfilePassword(body: PatchProfilePasswordRequest) {
  const { data } = await apiClient.patch<ApiSuccessResponse<TokenPairData>>(
    marketingPaths.profilePassword,
    body,
  )
  if (data.data?.access_token) {
    setAuthSession({
      access_token: data.data.access_token,
      refresh_token: data.data.refresh_token,
    })
  }
  return data
}