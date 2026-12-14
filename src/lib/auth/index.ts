import apiClient from '@/lib/api/client'
import { marketingPaths } from '@/lib/api/marketing/paths'
import type { ApiSuccessResponse, LoginRequest, TokenPairData } from '@/types/api'
import {
  ACCESS_TOKEN_KEY,
  SESSION_REJECTED_KEY,
  UNAUTHORIZED_EVENT,
} from '@/lib/auth/constants'

const REFRESH_TOKEN_KEY = 'chukar_refresh_token'

let sessionValidated = false
let validationPromise: Promise<boolean> | null = null

export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
    sessionStorage.removeItem(SESSION_REJECTED_KEY)
  } else {
    delete apiClient.defaults.headers.common.Authorization
    sessionStorage.removeItem(ACCESS_TOKEN_KEY)
    sessionStorage.removeItem(REFRESH_TOKEN_KEY)
    sessionValidated = false
  }
}

export function clearAuth() {
  setAuthToken(null)
  sessionStorage.setItem(SESSION_REJECTED_KEY, '1')
  sessionValidated = false
}

/** Returns whether a token exists pending validation; does not attach Authorization. */
export function restoreAuthFromStorage(): boolean {
  if (sessionStorage.getItem(SESSION_REJECTED_KEY) === '1') {
    return false
  }
  return !!sessionStorage.getItem(ACCESS_TOKEN_KEY)
}

export function isSessionValidated(): boolean {
  return sessionValidated
}

export async function validateSession(): Promise<boolean> {
  if (sessionStorage.getItem(SESSION_REJECTED_KEY) === '1') {
    sessionValidated = false
    delete apiClient.defaults.headers.common.Authorization
    return false
  }

  const token = sessionStorage.getItem(ACCESS_TOKEN_KEY)
  if (!token) {
    sessionValidated = false
    delete apiClient.defaults.headers.common.Authorization
    return false
  }

  if (sessionValidated) {
    return true
  }

  if (validationPromise) {
    return validationPromise
  }

  validationPromise = (async () => {
    try {
      apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
      const response = await apiClient.get(marketingPaths.categories, { params: { limit: 1 } })
      const envelope = response.data as ApiSuccessResponse<unknown>
      if (envelope?.success) {
        sessionValidated = true
        return true
      }
      clearAuth()
      return false
    } catch {
      clearAuth()
      return false
    } finally {
      validationPromise = null
    }
  })()

  return validationPromise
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
    const err = new Error(data.message || 'Unable to sign in. Please check your credentials.')
    throw err
  }
  setAuthToken(data.data.access_token)
  if (data.data.refresh_token) {
    sessionStorage.setItem(REFRESH_TOKEN_KEY, data.data.refresh_token)
  }
  sessionValidated = true
  return data.data
}

export async function refreshTokens(): Promise<TokenPairData | null> {
  const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY)
  if (!refreshToken) {
    return null
  }
  const { data } = await apiClient.post<ApiSuccessResponse<TokenPairData>>(
    '/api/v1/auth/refresh',
    { refresh_token: refreshToken },
  )
  if (!data.data?.access_token) {
    return null
  }
  setAuthToken(data.data.access_token)
  if (data.data.refresh_token) {
    sessionStorage.setItem(REFRESH_TOKEN_KEY, data.data.refresh_token)
  }
  sessionValidated = true
  return data.data
}

if (typeof window !== 'undefined') {
  queueMicrotask(() => {
    void validateSession()
  })
}