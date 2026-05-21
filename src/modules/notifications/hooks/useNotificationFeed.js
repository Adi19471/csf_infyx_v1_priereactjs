import { useQuery } from '@tanstack/react-query'
import { notificationService } from '../services/notificationService'

export const useNotificationFeed = () => useQuery({ queryKey: ['notification-feed'], queryFn: async () => notificationService.mockList() })
