export const createGateToken = (vehicleNo) => `GIN-${vehicleNo.replace(/\W/g, '').slice(-4)}-${Date.now().toString().slice(-5)}`
