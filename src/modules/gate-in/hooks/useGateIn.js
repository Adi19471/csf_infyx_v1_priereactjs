import { useGateOperations } from '../../../hooks/useGateOperations'

export const useGateIn = (params) => useGateOperations({ ...params, module: 'gate-in' })
