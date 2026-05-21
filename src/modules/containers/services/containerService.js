import { apiClient } from '../../../services/apiClient'
import { gateOperations } from '../../../data/gateOpsData'

export const containerService = {
  list: (params) => apiClient.get('/containers', { params }),
  mockList: () => gateOperations,
}
