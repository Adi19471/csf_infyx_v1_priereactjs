export const formatKpiValue = (value) => new Intl.NumberFormat('en-IN').format(Number(value) || 0)
