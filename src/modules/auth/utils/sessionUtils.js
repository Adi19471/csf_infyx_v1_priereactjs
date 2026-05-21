export const isSessionExpiring = (expiresAt, windowMs = 300000) => Boolean(expiresAt && expiresAt - Date.now() < windowMs)
