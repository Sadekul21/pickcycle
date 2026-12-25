export const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return /^\+?[\d\s-]+$/.test(phone) && digits.length >= 8 && digits.length <= 15;
};
