export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');
export const isPhone = (phone) => /^(\+62|62|0)8[1-9]\d{6,9}$/.test((phone || '').replace(/\s/g, ''));
