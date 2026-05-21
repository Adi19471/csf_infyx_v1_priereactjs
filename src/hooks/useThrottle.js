import { useCallback, useRef } from 'react'

export function useThrottle(callback, interval = 120) {
  const lastRun = useRef(0)

  return useCallback(
    (...args) => {
      const now = performance.now()
      if (now - lastRun.current >= interval) {
        lastRun.current = now
        callback(...args)
      }
    },
    [callback, interval],
  )
}
