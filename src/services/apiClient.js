import axios from 'axios'
import { useAppStore } from '../store/useAppStore'

let refreshPromise = null
const pendingRequests = new Map()

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/mock-api',
  timeout: 12000,
  headers: { 'X-CSRF-Ready': 'true' },
})

const refreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = new Promise((resolve) => {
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
  if (token) config.headers.Authorization = `Bearer ${token}`
  const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.params || {})}`
  pendingRequests.get(requestKey)?.abort()
  const controller = new AbortController()
  pendingRequests.set(requestKey, controller)
  config.signal = config.signal || controller.signal
  config.metadata = { requestKey, retryCount: config.metadata?.retryCount || 0 }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    pendingRequests.delete(response.config.metadata?.requestKey)
    return response
  },
  async (error) => {
    const original = error.config
    pendingRequests.delete(original?.metadata?.requestKey)

    if (error.response?.status === 401 && original && original.metadata?.retryCount < 1) {
      original.metadata.retryCount += 1
      const token = await refreshAccessToken()
      original.headers.Authorization = `Bearer ${token}`
      return apiClient(original)
    }

    if (error.response?.status === 401) {
      useAppStore.getState().logout()
    }

    if (!error.response && original && original.metadata?.retryCount < 2) {
      original.metadata.retryCount += 1
      await new Promise((resolve) => window.setTimeout(resolve, 250 * original.metadata.retryCount))
      return apiClient(original)
    }

    return Promise.reject(error)
  },
)

export const cancelApiRequest = (key) => pendingRequests.get(key)?.abort()
