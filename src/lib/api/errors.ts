import axios from 'axios'
import type { ApiErrorResponse } from '@/types/api'

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorResponse | undefined
    if (data && typeof data === 'object' && 'message' in data && data.message) {
      return data.message
    }
    if (error.response?.status === 401) {
      return 'Your session may have expired. Please sign in again.'
    }
    if (error.response?.status && error.response.status >= 500) {
      return 'Something went wrong. Please try again.'
    }
    if (error.code === 'ERR_NETWORK') {
      return 'Unable to connect. Please check your connection.'
    }
  }
  return 'Something went wrong. Please try again.'
}

export function parseApiError(error: unknown): { message: string; code?: string } {
  const message = getApiErrorMessage(error)
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorResponse | undefined
    return { message, code: data?.error?.code }
  }
  return { message }
}