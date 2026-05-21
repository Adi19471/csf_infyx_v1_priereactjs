import { useGateOperations } from '../../../hooks/useGateOperations'

export const useVehicles = (params) => useGateOperations({ ...params, module: 'vehicle' })
