export const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value || 0);
export const formatDate = (value) => value ? new Date(value).toLocaleString('id-ID') : '-';
