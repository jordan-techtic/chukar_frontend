import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type {
  ApiSuccessResponse,
  CreateUserRequest,
  UserData,
  UserListData,
} from '@/types/api'

export type UsersQuery = {
  search?: string
  page?: number
  limit?: number
}

export async function fetchUsers(params?: UsersQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<UserListData>>(marketingPaths.users, {
    params,
  })
  return data
}

export function usersFromResponse(response: ApiSuccessResponse<UserListData>) {
  return unwrapList<UserData>(response.data ?? undefined, 'users')
}

export async function createUser(body: CreateUserRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<UserData>>(marketingPaths.users, body)
  return data
}