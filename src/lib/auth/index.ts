import apiClient from '@/lib/api/client'
import type { ApiSuccessResponse, LoginRequest, TokenPairData } from '@/types/api'
import {
  ACCESS_TOKEN_KEY,
  SESSION_REJECTED_KEY,
  UNAUTHORIZED_EVENT,
} from '@/lib/auth/constants'

export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
    sessionStorage.removeItem(SESSION_REJECTED_KEY)
  } else {
    delete apiClient.defaults.headers.common.Authorization
    sessionStorage.removeItem(ACCESS_TOKEN_KEY)
  }
}

export function clearAuth() {
  setAuthToken(null)
  sessionStorage.setItem(SESSION_REJECTED_KEY, '1')
}

export function restoreAuthFromStorage(): boolean {
  if (sessionStorage.getItem(SESSION_REJECTED_KEY) === '1') {
    return false
  }
  const token = sessionStorage.getItem(ACCESS_TOKEN_KEY)
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
    return true
  }
  return false
}

export function getAccessToken(): string | null {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY)
}

export function handleUnauthorized() {
  clearAuth()
  window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
}

export async function login(credentials: LoginRequest): Promise<TokenPairData> {
  const { data } = await apiClient.post<ApiSuccessResponse<TokenPairData>>(
    '/api/v1/auth/login',
    credentials,
  )
  if (!data.data?.access_token) {
    throw new Error('Invalid login response.')
  }
  setAuthToken(data.data.access_token)
  return data.data
}