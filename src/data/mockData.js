export const currentUser = {
  id: 'u-1001',
  name: 'Aarav Menon',
  email: 'admin@octopuscfs.local',
  role: 'Super Admin',
  avatar: 'AM',
  permissions: ['*'],
}

export const roles = [
  { id: 1, name: 'Super Admin', users: 4, screens: 38, status: 'Active' },
  { id: 2, name: 'Finance Manager', users: 12, screens: 18, status: 'Active' },
  { id: 3, name: 'Warehouse Lead', users: 26, screens: 14, status: 'Active' },
  { id: 4, name: 'Auditor', users: 6, screens: 9, status: 'Restricted' },
]

export const permissions = [
  { screen: 'Dashboard', view: true, create: false, edit: true, approve: false, export: true },
  { screen: 'Users', view: true, create: true, edit: true, approve: false, export: true },
  { screen: 'Finance', view: true, create: true, edit: true, approve: true, export: true },
  { screen: 'Inventory', view: true, create: true, edit: true, approve: false, export: true },
  { screen: 'Audit Logs', view: true, create: false, edit: false, approve: false, export: true },
]

export const users = [
  { id: 101, name: 'Aarav Menon', email: 'aarav@octopuscfs.local', role: 'Super Admin', department: 'IT', status: 'Active', lastLogin: '2026-05-19 09:20' },
  { id: 102, name: 'Meera Shah', email: 'meera@octopuscfs.local', role: 'Finance Manager', department: 'Finance', status: 'Active', lastLogin: '2026-05-19 08:44' },
  { id: 103, name: 'Ravi Kumar', email: 'ravi@octopuscfs.local', role: 'Warehouse Lead', department: 'Logistics', status: 'Active', lastLogin: '2026-05-18 18:12' },
  { id: 104, name: 'Priya Reddy', email: 'priya@octopuscfs.local', role: 'Auditor', department: 'Compliance', status: 'Locked', lastLogin: '2026-05-17 14:03' },
]

export const transactions = Array.from({ length: 36 }, (_, index) => ({
  id: `INV-${6300 + index}`,
  customer: ['Northwind Logistics', 'Kaveri Retail', 'Metro Freight', 'Apex Components'][index % 4],
  type: ['Invoice', 'Credit Note', 'Payment', 'Purchase Order'][index % 4],
  amount: 12500 + index * 1380,
  status: ['Approved', 'Pending', 'In Review', 'Paid'][index % 4],
  owner: ['Aarav', 'Meera', 'Ravi', 'Priya'][index % 4],
  date: `2026-05-${String((index % 19) + 1).padStart(2, '0')}`,
}))

export const reports = [
  { name: 'Sales Performance', category: 'Sales', owner: 'Revenue Ops', updated: 'Today', value: '$4.8M', delta: '+12.4%' },
  { name: 'Finance Control Tower', category: 'Finance', owner: 'FP&A', updated: 'Today', value: '$1.2M', delta: '+4.1%' },
  { name: 'User Access Review', category: 'Security', owner: 'IAM', updated: 'Yesterday', value: '98%', delta: '+1.8%' },
  { name: 'Inventory Movement', category: 'Supply Chain', owner: 'Warehouse', updated: 'May 17', value: '12.4K', delta: '-2.2%' },
]

export const adminScreens = [
  { id: 'ADM-001', screen: 'Gate In Token Desk', module: 'Gate In', owner: 'Operations', status: 'Active', access: 'Role based', updated: '2026-05-19' },
  { id: 'ADM-002', screen: 'Gate Out Approval', module: 'Gate Out', owner: 'Security', status: 'Active', access: 'Approval based', updated: '2026-05-18' },
  { id: 'ADM-003', screen: 'Yard Slot Planner', module: 'Yard', owner: 'Yard Control', status: 'Active', access: 'Supervisor', updated: '2026-05-17' },
  { id: 'ADM-004', screen: 'Container History', module: 'Containers', owner: 'Documentation', status: 'Active', access: 'Read only', updated: '2026-05-16' },
  { id: 'ADM-005', screen: 'Audit Log Review', module: 'Admin', owner: 'Compliance', status: 'Restricted', access: 'Admin only', updated: '2026-05-15' },
]

export const securityPolicies = [
  { id: 'POL-001', policy: 'Idle Timeout', scope: 'All users', value: '30 minutes', status: 'Enabled', owner: 'Security' },
  { id: 'POL-002', policy: 'MFA Enforcement', scope: 'Admin roles', value: 'Required', status: 'Draft', owner: 'IAM' },
  { id: 'POL-003', policy: 'Export Approval', scope: 'Reports', value: 'Manager approval', status: 'Enabled', owner: 'Compliance' },
  { id: 'POL-004', policy: 'IP Allowlist', scope: 'Gate terminals', value: 'Terminal subnet', status: 'Enabled', owner: 'Network' },
]

export const integrationSettings = [
  { id: 'INT-001', integration: 'RFID Reader', endpoint: 'iot/rfid/events', module: 'Gate In', status: 'Ready', mode: 'WebSocket' },
  { id: 'INT-002', integration: 'OCR Camera', endpoint: 'vision/plate-read', module: 'Gate In', status: 'Ready', mode: 'REST' },
  { id: 'INT-003', integration: 'Weigh Bridge', endpoint: 'wb/ticket-sync', module: 'Gate In', status: 'Pending', mode: 'MQTT' },
  { id: 'INT-004', integration: 'E-Seal Verification', endpoint: 'seal/verify', module: 'Gate Out', status: 'Ready', mode: 'REST' },
  { id: 'INT-005', integration: 'WhatsApp Alerts', endpoint: 'notify/whatsapp', module: 'Notifications', status: 'Draft', mode: 'Webhook' },
]

export const reportCatalog = [
  { id: 'RPT-101', report: 'Gate In Register', module: 'Gate In', format: 'Excel/PDF', frequency: 'Hourly', owner: 'Gate Ops', status: 'Ready' },
  { id: 'RPT-102', report: 'Gate Out Validation', module: 'Gate Out', format: 'PDF', frequency: 'Daily', owner: 'Security', status: 'Ready' },
  { id: 'RPT-103', report: 'Yard Occupancy Heatmap', module: 'Yard', format: 'Excel', frequency: 'Live', owner: 'Yard Control', status: 'Draft' },
  { id: 'RPT-104', report: 'Vehicle Turnaround Time', module: 'Vehicles', format: 'Excel/PDF', frequency: 'Shift', owner: 'Transport', status: 'Ready' },
  { id: 'RPT-105', report: 'User Activity Audit', module: 'Admin', format: 'PDF', frequency: 'Weekly', owner: 'Compliance', status: 'Ready' },
]

export const notifications = [
  { id: 1, title: 'Finance approval queued', body: '8 invoices are ready for approval.', read: false, severity: 'info', time: '2m' },
  { id: 2, title: 'Inventory threshold alert', body: 'SKU AX-992 is below reorder level.', read: false, severity: 'warn', time: '18m' },
  { id: 3, title: 'Login from new device', body: 'Security event for auditor account.', read: true, severity: 'error', time: '1h' },
]

export const chartSeries = {
  revenue: [
    { month: 'Jan', revenue: 320, cost: 190, margin: 130 },
    { month: 'Feb', revenue: 410, cost: 240, margin: 170 },
    { month: 'Mar', revenue: 380, cost: 225, margin: 155 },
    { month: 'Apr', revenue: 520, cost: 290, margin: 230 },
    { month: 'May', revenue: 610, cost: 330, margin: 280 },
    { month: 'Jun', revenue: 690, cost: 360, margin: 330 },
  ],
  mix: [
    { name: 'Logistics', value: 42 },
    { name: 'Finance', value: 26 },
    { name: 'Inventory', value: 20 },
    { name: 'Admin', value: 12 },
  ],
}

export const auditLogs = [
  { actor: 'Aarav Menon', action: 'Updated role permissions', ip: '10.20.4.18', module: 'IAM', time: '2026-05-19 09:41' },
  { actor: 'Meera Shah', action: 'Exported finance report', ip: '10.20.9.23', module: 'Reports', time: '2026-05-19 08:55' },
  { actor: 'System', action: 'Refreshed JWT tokens', ip: 'Internal', module: 'Security', time: '2026-05-19 08:01' },
]

export const orgChart = [
  {
    expanded: true,
    type: 'person',
    data: { name: 'COO Office', title: 'Enterprise Operations' },
    children: [
      { expanded: true, data: { name: 'Finance', title: 'Controls and FP&A' } },
      { expanded: true, data: { name: 'Logistics', title: 'Transport and Warehousing' } },
      { expanded: true, data: { name: 'Technology', title: 'ERP Platform' } },
    ],
  },
]
