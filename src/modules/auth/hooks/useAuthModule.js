import { useAppStore } from '../../../store/useAppStore'

export const useAuthModule = () => useAppStore((state) => state.auth)
