import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type {
  ApiSuccessResponse,
  CreateSocialPostRequest,
  SocialPostData,
  UpdateSocialPostRequest,
} from '@/types/api'

export async function fetchSocialPost(postId: string) {
  const { data } = await apiClient.get<ApiSuccessResponse<SocialPostData>>(
    marketingPaths.socialPostById(postId),
  )
  return data
}

export async function createSocialPost(body: CreateSocialPostRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<SocialPostData>>(
    marketingPaths.socialPosts,
    body,
  )
  return data
}

export async function updateSocialPost(postId: string, body: UpdateSocialPostRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<SocialPostData>>(
    marketingPaths.socialPostById(postId),
    body,
  )
  return data
}

export async function deleteSocialPost(postId: string) {
  await apiClient.delete(marketingPaths.socialPostById(postId))
}