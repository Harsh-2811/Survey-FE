export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateSurveyForm({ title }) {
  const errors = {};
  if (!isNotEmpty(title)) errors.title = 'Survey title is required';
  return errors;
}

export function validateQuestionForm({ text, question_type, options }) {
  const errors = {};
  if (!isNotEmpty(text)) errors.text = 'Question text is required';
  if (!question_type) errors.question_type = 'Question type is required';

  const needsOptions = ['single_choice', 'multiple_choice'].includes(question_type);
  if (needsOptions && (!options || options.filter((o) => o.trim()).length < 2)) {
    errors.options = 'At least 2 options are required for choice questions';
  }

  return errors;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!isNotEmpty(email)) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Invalid email format';
  if (!isNotEmpty(password)) errors.password = 'Password is required';
  return errors;
}

export function validateRegisterForm({ email, password, password_confirm, org_name }) {
  const errors = validateLoginForm({ email, password });
  if (!isNotEmpty(org_name)) errors.org_name = 'Organization name is required';
  if (password !== password_confirm) errors.password_confirm = 'Passwords do not match';
  if (password && password.length < 8) errors.password = 'Password must be at least 8 characters';
  return errors;
}
