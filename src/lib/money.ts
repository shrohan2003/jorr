const format = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
/** 12500 -> "৳12,500" */
export const taka = (amount: number) => `৳${format.format(amount)}`
