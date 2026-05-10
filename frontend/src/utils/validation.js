/**
 * @fileoverview Validation utilities for admin panel
 * Contains validation functions for properties, tickets, and form inputs
 */

/**
 * Validates email format
 * @param {string} email - Email address to validate
 * @returns {boolean} Whether the email is valid
 */
export function validateEmail(email) {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates rent amount
 * @param {number} rent - Rent amount to validate
 * @returns {boolean} Whether the rent is valid
 */
export function validateRent(rent) {
  return typeof rent === 'number' && rent >= 1000;
}

/**
 * Validates deposit amount
 * @param {number} deposit - Deposit amount to validate
 * @returns {boolean} Whether the deposit is valid
 */
export function validateDeposit(deposit) {
  return typeof deposit === 'number' && deposit > 0;
}

/**
 * Validates that a date is not in the past
 * @param {string} dateString - ISO date string to validate
 * @returns {boolean} Whether the date is valid (not in past)
 */
export function validateAvailableDate(dateString) {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

/**
 * Validates ticket subject
 * @param {string} subject - Subject to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
export function validateTicketSubject(subject) {
  if (!subject || subject.trim().length === 0) {
    return { valid: false, error: 'Subject is required' };
  }
  if (subject.length < 5) {
    return { valid: false, error: 'Subject must be at least 5 characters' };
  }
  if (subject.length > 100) {
    return { valid: false, error: 'Subject must not exceed 100 characters' };
  }
  return { valid: true };
}

/**
 * Validates ticket description
 * @param {string} description - Description to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
export function validateTicketDescription(description) {
  if (!description || description.trim().length === 0) {
    return { valid: false, error: 'Description is required' };
  }
  if (description.length < 20) {
    return { valid: false, error: 'Description must be at least 20 characters' };
  }
  if (description.length > 1000) {
    return { valid: false, error: 'Description must not exceed 1000 characters' };
  }
  return { valid: true };
}

/**
 * Validates ticket contact email
 * @param {string} email - Email to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
export function validateTicketEmail(email) {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: 'Email is required' };
  }
  if (!validateEmail(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }
  return { valid: true };
}

/**
 * Validates admin response message
 * @param {string} message - Response message to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
export function validateResponseMessage(message) {
  if (!message || message.trim().length === 0) {
    return { valid: false, error: 'Response message is required' };
  }
  if (message.length < 10) {
    return { valid: false, error: 'Response must be at least 10 characters' };
  }
  if (message.length > 2000) {
    return { valid: false, error: 'Response must not exceed 2000 characters' };
  }
  return { valid: true };
}

/**
 * Validates resolution note
 * @param {string} note - Resolution note to validate
 * @returns {{valid: boolean, error?: string}} Validation result
 */
export function validateResolutionNote(note) {
  if (!note || note.trim().length === 0) {
    return { valid: false, error: 'Resolution note is required when resolving a ticket' };
  }
  if (note.length < 10) {
    return { valid: false, error: 'Resolution note must be at least 10 characters' };
  }
  if (note.length > 500) {
    return { valid: false, error: 'Resolution note must not exceed 500 characters' };
  }
  return { valid: true };
}

/**
 * Validates complete ticket submission data
 * @param {import('../types/admin').TicketSubmissionData} data - Ticket data to validate
 * @returns {{valid: boolean, errors: Record<string, string>}} Validation result with field-specific errors
 */
export function validateTicketSubmission(data) {
  const errors = {};

  const subjectValidation = validateTicketSubject(data.subject);
  if (!subjectValidation.valid) {
    errors.subject = subjectValidation.error;
  }

  const descriptionValidation = validateTicketDescription(data.description);
  if (!descriptionValidation.valid) {
    errors.description = descriptionValidation.error;
  }

  const emailValidation = validateTicketEmail(data.contactEmail);
  if (!emailValidation.valid) {
    errors.contactEmail = emailValidation.error;
  }

  if (!data.priority || !['low', 'medium', 'high'].includes(data.priority)) {
    errors.priority = 'Please select a priority level';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Validates property for publishing (checks all required fields)
 * @param {import('../types/admin').PropertyListing} property - Property to validate
 * @returns {{valid: boolean, errors: string[]}} Validation result with list of errors
 */
export function validatePropertyForPublishing(property) {
  const errors = [];

  if (!property.title || property.title.length < 10) {
    errors.push('Title must be at least 10 characters');
  }

  if (!property.description || property.description.length < 50) {
    errors.push('Description must be at least 50 characters');
  }

  if (!validateRent(property.rent)) {
    errors.push('Rent must be at least ₹1000');
  }

  if (!validateDeposit(property.deposit)) {
    errors.push('Deposit must be a positive amount');
  }

  if (!property.images || property.images.length === 0) {
    errors.push('At least one property image is required');
  }

  if (!property.amenities || property.amenities.length === 0) {
    errors.push('At least one amenity must be specified');
  }

  if (!property.location || property.location.trim().length === 0) {
    errors.push('Location is required');
  }

  if (!property.availableFrom) {
    errors.push('Available from date is required');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitizes user input to prevent XSS attacks
 * @param {string} input - Input string to sanitize
 * @returns {string} Sanitized string
 */
export function sanitizeInput(input) {
  if (!input) return '';
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}
