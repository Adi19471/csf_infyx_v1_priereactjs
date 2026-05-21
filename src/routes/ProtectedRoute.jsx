import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { canAccess, routePermissions } from '../utils/permissions'

export function ProtectedRoute({ children }) {
  const location = useLocation()
  const auth = useAppStore((state) => state.auth)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    if (!auth.expiresAt) return
    const timeout = window.setTimeout(() => {
      useAppStore.getState().logout()
      setExpired(true)
    }, Math.max(auth.expiresAt - Date.now(), 0))
    return () => window.clearTimeout(timeout)
  }, [auth.expiresAt])

  if (expired || !auth.token || !auth.user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!canAccess(auth.user, routePermissions[location.pathname])) {
    return <Navigate to="/403" replace />
  }

  return children
}
