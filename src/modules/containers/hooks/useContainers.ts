import { useGateOperations } from '../../../hooks/useGateOperations'

export const useContainers = (params) => useGateOperations({ ...params, module: 'containers' })
