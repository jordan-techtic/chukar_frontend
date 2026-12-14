import type { AxiosError, InternalAxiosRequestConfig } from 'axios'
import apiClient from '@/lib/api/client'
import type { ApiSuccessResponse, LoginRequest, TokenPairData } from '@/types/api'
import {
  ACCESS_TOKEN_KEY,
  SESSION_REJECTED_KEY,
  UNAUTHORIZED_EVENT,
} from '@/lib/auth/constants'

const REFRESH_TOKEN_KEY = 'chukar_refresh_token'

let sessionValidated = false
let validationPromise: Promise<boolean> | null = null
let authInterceptorInstalled = false

function readStorage(key: string): string | null {
  return localStorage.getItem(key)
}

function writeStorage(key: string, value: string) {
  localStorage.setItem(key, value)
}

function removeStorage(key: string) {
  localStorage.removeItem(key)
}

export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
    writeStorage(ACCESS_TOKEN_KEY, token)
    removeStorage(SESSION_REJECTED_KEY)
  } else {
    delete apiClient.defaults.headers.common.Authorization
    removeStorage(ACCESS_TOKEN_KEY)
    removeStorage(REFRESH_TOKEN_KEY)
    sessionValidated = false
  }
}

export function clearAuth() {
  setAuthToken(null)
  writeStorage(SESSION_REJECTED_KEY, '1')
  sessionValidated = false
}

/** Restores access token from localStorage and sets axios Authorization per CF-285. */
export function restoreAuthFromStorage(): boolean {
  if (readStorage(SESSION_REJECTED_KEY) === '1') {
    return false
  }
  const token = readStorage(ACCESS_TOKEN_KEY)
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`
    sessionValidated = true
    return true
  }
  return false
}

export function isSessionValidated(): boolean {
  return sessionValidated
}

export async function validateSession(): Promise<boolean> {
  if (readStorage(SESSION_REJECTED_KEY) === '1') {
    sessionValidated = false
    delete apiClient.defaults.headers.common.Authorization
    return false
  }

  const token = readStorage(ACCESS_TOKEN_KEY)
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
      const refreshToken = readStorage(REFRESH_TOKEN_KEY)
      if (refreshToken) {
        const refreshed = await refreshTokens()
        if (refreshed) {
          sessionValidated = true
          return true
        }
        clearAuth()
        return false
      }
      sessionValidated = true
      return true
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
  return readStorage(ACCESS_TOKEN_KEY)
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
    throw new Error(data.message || 'Unable to sign in. Please check your credentials.')
  }
  setAuthToken(data.data.access_token)
  if (data.data.refresh_token) {
    writeStorage(REFRESH_TOKEN_KEY, data.data.refresh_token)
  }
  sessionValidated = true
  return data.data
}

export async function refreshTokens(): Promise<TokenPairData | null> {
  const refreshToken = readStorage(REFRESH_TOKEN_KEY)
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
    writeStorage(REFRESH_TOKEN_KEY, data.data.refresh_token)
  }
  sessionValidated = true
  return data.data
}

function installAuthResponseInterceptor() {
  if (authInterceptorInstalled) {
    return
  }
  authInterceptorInstalled = true

  apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const config = error.config as InternalAxiosRequestConfig & { _authRetry?: boolean }
      if (error.response?.status === 401 && config && !config._authRetry) {
        const isRefreshCall = config.url?.includes('/api/v1/auth/refresh')
        if (!isRefreshCall) {
          config._authRetry = true
          const refreshed = await refreshTokens()
          if (refreshed?.access_token) {
            config.headers.Authorization = `Bearer ${refreshed.access_token}`
            return apiClient.request(config)
          }
        }
      }
      return Promise.reject(error)
    },
  )
}

installAuthResponseInterceptor()