import { useQuery } from '@tanstack/react-query'
import { reportService } from '../services/reportService'

export const useReports = () => useQuery({ queryKey: ['reports'], queryFn: async () => reportService.mockList() })
