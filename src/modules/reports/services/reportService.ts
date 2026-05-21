import { apiClient } from '../../../services/apiClient'
import { reports } from '../../../data/mockData'

export const reportService = {
  list: (params) => apiClient.get('/reports', { params }),
  mockList: () => reports,
}
