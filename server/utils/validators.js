export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validatePhoneNumber = (phoneNumber) => {
  const phoneRegex = /^[0-9]{10,}$/;
  return phoneRegex.test(phoneNumber.replace(/\D/g, ''));
};

export const validateForm = (fields) => {
  for (const [key, value] of Object.entries(fields)) {
    if (!value || value.trim() === '') {
      return { valid: false, error: `${key} is required` };
    }
  }
  return { valid: true };
};
