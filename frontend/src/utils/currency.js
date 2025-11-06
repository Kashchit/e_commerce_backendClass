export const formatINR = (amount) => {
  if (amount === null || amount === undefined || isNaN(Number(amount))) return '₹0';
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Number(amount));
  } catch {
    return `₹${Number(amount).toFixed(2)}`;
  }
};
