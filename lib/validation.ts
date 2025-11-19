/**
 * Validation utilities for forms
 */

/**
 * Validates Czech phone number
 * Accepts formats: +420123456789, 420123456789, 123456789, +420 123 456 789
 * SIMPLIFIED for launch - accepts any non-empty number
 */
export function validatePhoneNumber(phone: string): { valid: boolean; message?: string } {
  if (!phone || phone.trim().length === 0) {
    return { valid: false, message: 'Phone number is required' };
  }

  // SIMPLIFIED: Just check if it has at least 6 digits
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  const hasDigits = /\d{6,}/.test(cleaned);

  if (!hasDigits) {
    return {
      valid: false,
      message: 'Please enter a valid phone number (min. 6 digits)',
    };
  }

  return { valid: true };
}

/**
 * Validates email address
 * UPDATED: Email is now REQUIRED for login
 */
export function validateEmail(email: string): { valid: boolean; message?: string } {
  if (!email || email.trim().length === 0) {
    return { valid: false, message: 'Email is required' }; // Email is REQUIRED
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      valid: false,
      message: 'Invalid email address',
    };
  }

  return { valid: true };
}

/**
 * Validates password strength
 * SIMPLIFIED for launch - just check minimum length
 */
export function validatePassword(password: string): { valid: boolean; message?: string; strength?: 'weak' | 'medium' | 'strong' } {
  if (!password || password.length === 0) {
    return { valid: false, message: 'Password is required' };
  }

  if (password.length < 4) {
    return {
      valid: false,
      message: 'Password must be at least 4 characters',
      strength: 'weak',
    };
  }

  // Always return medium strength for now
  return { valid: true, strength: 'medium' };
}

/**
 * Validates age (must be 18+)
 */
export function validateAge(age: number | string): { valid: boolean; message?: string } {
  const ageNum = typeof age === 'string' ? parseInt(age) : age;

  if (isNaN(ageNum)) {
    return { valid: false, message: 'Please enter a valid age' };
  }

  if (ageNum < 18) {
    return {
      valid: false,
      message: 'You must be at least 18 years old',
    };
  }

  if (ageNum > 99) {
    return {
      valid: false,
      message: 'Please enter a valid age',
    };
  }

  return { valid: true };
}

/**
 * Validates image file
 */
export function validateImageFile(file: File): { valid: boolean; message?: string } {
  // Check file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      message: 'Invalid format. Use JPG, PNG, or WEBP',
    };
  }

  // Check HEIC explicitly (sometimes has wrong MIME type)
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (extension === 'heic' || extension === 'heif') {
    return {
      valid: false,
      message: 'HEIC format is not supported. On iPhone: Settings → Camera → Formats → "Most Compatible"',
    };
  }

  // Check file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    const sizeMB = (file.size / 1024 / 1024).toFixed(2);
    return {
      valid: false,
      message: `Photo is too large (${sizeMB}MB). Maximum is 5MB`,
    };
  }

  return { valid: true };
}

/**
 * Validates business name (min 3 chars, max 50 chars)
 */
export function validateBusinessName(name: string): { valid: boolean; message?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, message: 'Business name is required' };
  }

  const trimmed = name.trim();

  if (trimmed.length < 3) {
    return {
      valid: false,
      message: 'Name must be at least 3 characters',
    };
  }

  if (trimmed.length > 50) {
    return {
      valid: false,
      message: 'Name can be maximum 50 characters',
    };
  }

  return { valid: true };
}

/**
 * Validates profile name (min 2 chars, max 30 chars)
 */
export function validateProfileName(name: string): { valid: boolean; message?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, message: 'Name is required' };
  }

  const trimmed = name.trim();

  if (trimmed.length < 2) {
    return {
      valid: false,
      message: 'Name must be at least 2 characters',
    };
  }

  if (trimmed.length > 30) {
    return {
      valid: false,
      message: 'Name can be maximum 30 characters',
    };
  }

  return { valid: true };
}
