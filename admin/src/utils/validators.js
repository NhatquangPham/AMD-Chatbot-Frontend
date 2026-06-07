export const isEmail = (value = "") => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const isRequired = (value) => value !== undefined && value !== null && String(value).trim().length > 0;
export const isNonNegativeInteger = (value) => Number.isInteger(Number(value)) && Number(value) >= 0;

