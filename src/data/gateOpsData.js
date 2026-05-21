const vehicleTypes = ['Trailer', 'Container Truck', 'Tanker', 'LCV', 'Forklift Carrier']
const statuses = ['Gate Queue', 'OCR Pending', 'RFID Verified', 'Yard Allocated', 'Weigh Bridge', 'Security Hold', 'Ready Out']
const yards = ['A1', 'A2', 'B1', 'B2', 'C1', 'D4']
const carriers = ['Octopus Logistics', 'Eastern Freight', 'BluePort Lines', 'HarborLink', 'TransAxis']

export const gateKpis = [
  { label: 'Vehicles In Yard', value: '1,284', change: '+8.4%', tone: 'blue' },
  { label: 'Gate In/Hour', value: '142', change: '+11.2%', tone: 'teal' },
  { label: 'Pending Out Pass', value: '37', change: '-6.8%', tone: 'amber' },
  { label: 'Yard Capacity', value: '78%', change: '+3.1%', tone: 'green' },
]

export const gateOperations = Array.from({ length: 2500 }, (_, index) => {
  const status = statuses[index % statuses.length]
  const gate = index % 2 === 0 ? 'Gate In' : 'Gate Out'
  return {
    id: `OCT-${String(900000 + index)}`,
    token: `TOK-${String(41000 + index)}`,
    gate,
    vehicleNo: `AP${String(10 + (index % 70)).padStart(2, '0')} T${String(1000 + index).slice(-4)}`,
    driver: ['Ramesh K', 'Imran S', 'Vikram P', 'Suresh N', 'Lakshmi R'][index % 5],
    containerNo: `OCTU${String(7000000 + index)}`,
    isoType: ['20GP', '40HC', '20RF', '40GP'][index % 4],
    carrier: carriers[index % carriers.length],
    vehicleType: vehicleTypes[index % vehicleTypes.length],
    yard: yards[index % yards.length],
    bay: `BAY-${String((index % 42) + 1).padStart(2, '0')}`,
    slot: `${String.fromCharCode(65 + (index % 6))}-${(index % 24) + 1}`,
    weight: 12000 + (index % 19000),
    status,
    invoiceStatus: index % 5 === 0 ? 'Hold' : 'Validated',
    sealStatus: index % 7 === 0 ? 'Mismatch' : 'Verified',
    ocrConfidence: `${88 + (index % 12)}%`,
    rfid: index % 6 === 0 ? 'Pending' : 'Read',
    eta: `2026-05-${String((index % 28) + 1).padStart(2, '0')} ${String(7 + (index % 12)).padStart(2, '0')}:30`,
    updatedAt: `${index % 59}m ago`,
  }
})

export const yardSlots = Array.from({ length: 96 }, (_, index) => ({
  id: `slot-${index}`,
  yard: yards[index % yards.length],
  bay: `BAY-${String((index % 24) + 1).padStart(2, '0')}`,
  occupancy: 45 + (index % 53),
  status: ['Available', 'Occupied', 'Reserved', 'Blocked'][index % 4],
}))

export const gateActivity = [
  { title: 'OCR plate captured', body: 'Vehicle AP24 T9021 matched token TOK-41091.', time: 'Now' },
  { title: 'RFID verified', body: 'Container OCTU7000182 passed RFID reader 2.', time: '4m' },
  { title: 'Out pass generated', body: 'Security approved exit for OCT-900184.', time: '9m' },
  { title: 'Yard slot changed', body: 'Container moved from A1-12 to B2-08.', time: '16m' },
]

export const gateChartSeries = [
  { hour: '06:00', gateIn: 62, gateOut: 44, pending: 18 },
  { hour: '08:00', gateIn: 118, gateOut: 92, pending: 31 },
  { hour: '10:00', gateIn: 142, gateOut: 121, pending: 27 },
  { hour: '12:00', gateIn: 136, gateOut: 128, pending: 22 },
  { hour: '14:00', gateIn: 158, gateOut: 147, pending: 19 },
  { hour: '16:00', gateIn: 171, gateOut: 163, pending: 14 },
]
