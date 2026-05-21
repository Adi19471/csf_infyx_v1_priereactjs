export const createOutPassNo = (token) => `OUT-${token}-${Date.now().toString().slice(-5)}`
