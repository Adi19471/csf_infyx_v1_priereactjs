import { useQuery } from '@tanstack/react-query'
import { gateOperations } from '../data/gateOpsData'

export function useGateOperations({ module = 'all', page = 0, rows = 100, search = '' } = {}) {
  return useQuery({
    queryKey: ['gate-operations', module, page, rows, search],
    queryFn: async () => {
      const query = search.toLowerCase()
      const scoped = gateOperations.filter((row) => {
        const inModule =
          module === 'all' ||
          (module === 'gate-in' && row.gate === 'Gate In') ||
          (module === 'gate-out' && row.gate === 'Gate Out') ||
          (module === 'yard' && row.yard) ||
          (module === 'containers' && row.containerNo) ||
          (module === 'vehicle' && row.vehicleNo)
        const matches = !query || Object.values(row).some((value) => String(value).toLowerCase().includes(query))
        return inModule && matches
      })

      return {
        rows: scoped.slice(page * rows, page * rows + rows),
        total: scoped.length,
        allRows: scoped,
      }
    },
    placeholderData: (previous) => previous,
    staleTime: 1000 * 30,
  })
}
