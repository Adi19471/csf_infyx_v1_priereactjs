import { apiClient } from '../../../services/apiClient'
import { yardSlots } from '../../../data/gateOpsData'

export const yardService = {
  list: (params) => apiClient.get('/yard', { params }),
  mockSlots: () => yardSlots,
}
