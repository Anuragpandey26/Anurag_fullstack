

export const validateEmail = (email: string): boolean => {
  const trimmed = email.trim();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(trimmed);
};

export const validateFullName = (name: string): boolean => {
  const trimmed = name.trim();
  if (trimmed.length < 2) return false;
  const re = /^[A-Za-z]+[A-Za-z\s\-']*$/;
  return re.test(trimmed);
};