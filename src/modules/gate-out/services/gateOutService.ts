import { apiClient } from '../../../services/apiClient'
import { gateOperations } from '../../../data/gateOpsData'

export const gateOutService = {
  list: (params) => apiClient.get('/gate-out', { params }),
  mockList: () => gateOperations.filter((row) => row.gate === 'Gate Out'),
}
