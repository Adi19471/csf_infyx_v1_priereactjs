import { useGateOperations } from '../../../hooks/useGateOperations'

export const useGateOut = (params) => useGateOperations({ ...params, module: 'gate-out' })
