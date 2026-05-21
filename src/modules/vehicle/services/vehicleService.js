import { apiClient } from '../../../services/apiClient'
import { gateOperations } from '../../../data/gateOpsData'

export const vehicleService = {
  list: (params) => apiClient.get('/vehicles', { params }),
  mockList: () => gateOperations,
}
