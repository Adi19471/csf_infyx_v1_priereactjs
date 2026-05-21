export type AuthSession = {
  user: unknown
  token: string | null
  refreshToken: string | null
  expiresAt: number | null
}

export type ApiRequestMetadata = {
  requestKey: string
  retryCount: number
}
