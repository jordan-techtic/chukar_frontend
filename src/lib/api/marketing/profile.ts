import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type {
  ApiSuccessResponse,
  PatchProfilePasswordRequest,
  TokenPairData,
  UpdateProfileRequest,
  UserData,
} from '@/types/api'

export async function updateProfile(body: UpdateProfileRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<UserData>>(
    marketingPaths.profile,
    body,
  )
  return data
}

export async function patchProfilePassword(body: PatchProfilePasswordRequest) {
  const { data } = await apiClient.patch<ApiSuccessResponse<TokenPairData>>(
    marketingPaths.profilePassword,
    body,
  )
  return data
}