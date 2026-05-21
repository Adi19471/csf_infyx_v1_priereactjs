import { apiClient } from '../../../services/apiClient'
import { notifications } from '../../../data/mockData'

export const notificationService = {
  list: () => apiClient.get('/notifications'),
  mockList: () => notifications,
}
