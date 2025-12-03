export const validatePassword = (password) => {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isLongEnough = password.length >= 8;

  const score = [hasUpper, hasLower, hasNumber, hasSpecial, isLongEnough].filter(Boolean).length;
  
  if (score < 3) return { strength: 'weak', message: 'Password must contain uppercase, lowercase, number, and special character' };
  if (score < 5) return { strength: 'medium', message: 'Password is medium strength' };
  return { strength: 'strong', message: 'Password is strong' };
};