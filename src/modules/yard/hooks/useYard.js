import { useGateOperations } from '../../../hooks/useGateOperations'

export const useYard = (params) => useGateOperations({ ...params, module: 'yard' })
