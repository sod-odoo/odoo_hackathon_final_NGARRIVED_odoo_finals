// Password validation utility
export const validatePassword = (password) => {
  const requirements = {
    minLength: password.length >= 8,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
  };

  const isValid = Object.values(requirements).every(Boolean);
  const strength = Object.values(requirements).filter(Boolean).length;

  let strengthLabel = '';
  if (strength <= 2) strengthLabel = 'Weak';
  else if (strength <= 4) strengthLabel = 'Fair';
  else strengthLabel = 'Strong';

  return {
    isValid,
    requirements,
    strength,
    strengthLabel
  };
};

export const getPasswordStrengthColor = (strength) => {
  if (strength <= 2) return 'text-red-500';
  if (strength <= 4) return 'text-yellow-500';
  return 'text-green-500';
};

export const getPasswordStrengthBgColor = (strength) => {
  if (strength <= 2) return 'bg-red-500';
  if (strength <= 4) return 'bg-yellow-500';
  return 'bg-green-500';
};
