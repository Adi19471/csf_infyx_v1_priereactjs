import { gateActivity, gateChartSeries, gateKpis } from '../../../data/gateOpsData'

export const dashboardService = {
  liveSnapshot: () => Promise.resolve({ gateKpis, gateActivity, gateChartSeries }),
}
