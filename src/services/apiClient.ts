import axios, { AxiosHeaders, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAppStore } from '../store/useAppStore'
import type { ApiRequestMetadata } from '../types/api'

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    metadata?: ApiRequestMetadata
  }
}

let refreshPromise: Promise<string> | null = null
const pendingRequests = new Map<string, AbortController>()

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/mock-api',
  timeout: 12000,
  headers: { 'X-CSRF-Ready': 'true' },
})

const getRetryCount = (config?: InternalAxiosRequestConfig) => config?.metadata?.retryCount ?? 0

const refreshAccessToken = async (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = new Promise<string>((resolve) => {
      window.setTimeout(() => {
        const nextToken = `mock.jwt.access.${Date.now()}`
        const current = useAppStore.getState().auth
        useAppStore.getState().login({ ...current, token: nextToken, expiresAt: Date.now() + 1000 * 60 * 45 })
        resolve(nextToken)
      }, 200)
    }).finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

apiClient.interceptors.request.use((config) => {
  const token = useAppStore.getState().auth.token
  config.headers = AxiosHeaders.from(config.headers)

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }

  const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.params || {})}`
  pendingRequests.get(requestKey)?.abort()

  const controller = new AbortController()
  pendingRequests.set(requestKey, controller)
  config.signal = config.signal || controller.signal
  config.metadata = { requestKey, retryCount: getRetryCount(config) }

  return config
})

apiClient.interceptors.response.use(
  (response) => {
    pendingRequests.delete(response.config.metadata?.requestKey ?? '')
    return response
  },
  async (error: AxiosError) => {
    const original = error.config
    pendingRequests.delete(original?.metadata?.requestKey ?? '')

    if (error.response?.status === 401 && original && getRetryCount(original) < 1) {
      original.metadata = { requestKey: original.metadata?.requestKey ?? '', retryCount: getRetryCount(original) + 1 }
      const token = await refreshAccessToken()
      original.headers = AxiosHeaders.from(original.headers)
      original.headers.set('Authorization', `Bearer ${token}`)
      return apiClient(original)
    }

    if (error.response?.status === 401) {
      useAppStore.getState().logout()
    }

    if (!error.response && original && getRetryCount(original) < 2) {
      original.metadata = { requestKey: original.metadata?.requestKey ?? '', retryCount: getRetryCount(original) + 1 }
      await new Promise((resolve) => window.setTimeout(resolve, 250 * getRetryCount(original)))
      return apiClient(original)
    }

    return Promise.reject(error)
  },
)

export const cancelApiRequest = (key: string) => pendingRequests.get(key)?.abort()
