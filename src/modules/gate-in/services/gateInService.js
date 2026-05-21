import { apiClient } from '../../../services/apiClient'
import { gateOperations } from '../../../data/gateOpsData'

export const gateInService = {
  list: (params) => apiClient.get('/gate-in', { params }),
  mockList: () => gateOperations.filter((row) => row.gate === 'Gate In'),
}
