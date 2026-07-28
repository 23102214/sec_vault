export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function validatePasswordStrength(password) {
  if (!password) return { score: 0, label: 'Empty', isValid: false, feedback: [] };
  const feedback = [];
  let score = 0;

  if (password.length >= 8) score += 1;
  else feedback.push('Must be at least 8 characters long');

  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push('Include at least one uppercase letter');

  if (/[0-9]/.test(password)) score += 1;
  else feedback.push('Include at least one number');

  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  else feedback.push('Include at least one special character (!@#$%^&*)');

  const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Enterprise Grade'];
  return {
    score,
    label: labels[score] || 'Weak',
    isValid: score >= 3,
    feedback,
  };
}

export function validateDocumentFile(file, maxMB = 100) {
  if (!file) return { isValid: false, error: 'No file selected' };
  const maxBytes = maxMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return { isValid: false, error: `File size exceeds enterprise maximum limit of ${maxMB} MB` };
  }
  return { isValid: true, error: null };
}
