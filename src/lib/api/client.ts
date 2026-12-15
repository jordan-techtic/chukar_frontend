import axios from 'axios'
import { handleUnauthorized } from '@/lib/auth'
import { ACCESS_TOKEN_KEY } from '@/lib/auth/constants'

function publicApiBase(): string {
  const raw =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_BASE_URL) ||
    "http://127.0.0.1:8001";
  return raw.replace(/\/$/, "");
}

const baseURL = publicApiBase()

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem(ACCESS_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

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