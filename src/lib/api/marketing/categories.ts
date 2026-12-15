import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import { unwrapList } from '@/lib/api/marketing/unwrap'
import type {
  ApiSuccessResponse,
  CategoryData,
  CategoryListData,
  CreateCategoryRequest,
} from '@/types/api'

export type CategoriesQuery = {
  search?: string
  page?: number
  limit?: number
}

export async function fetchCategories(params?: CategoriesQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<CategoryListData>>(
    marketingPaths.categories,
    { params },
  )
  return data
}

export function categoriesFromResponse(response: ApiSuccessResponse<CategoryListData>) {
  return unwrapList<CategoryData>(response.data ?? undefined, 'categories')
}

export async function createCategory(body: CreateCategoryRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<CategoryData>>(
    marketingPaths.categories,
    body,
  )
  return data
}