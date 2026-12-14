import axios from 'axios'
import { handleUnauthorized } from '@/lib/auth'

const baseURL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8001'

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const path = window.location.pathname
      if (path !== '/login') {
        handleUnauthorized()
      }
    }
    return Promise.reject(error)
  },
)

export default apiClient