/**
 * @fileoverview Helper utilities for admin panel operations
 * Includes ticket ID generation, date formatting, and workflow helpers
 */

/**
 * Generates a unique ticket ID in format TKT-YYYYMMDD-XXXX
 * @returns {string} Unique ticket ID
 */
export function generateTicketId() {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `TKT-${dateStr}-${randomNum}`;
}

/**
 * Generates a unique response ID
 * @returns {string} Unique response ID
 */
export function generateResponseId() {
  return `RES-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Generates a unique log ID
 * @returns {string} Unique log ID
 */
export function generateLogId() {
  return `LOG-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Formats a date string to human-readable format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date (e.g., "Jan 15, 2026")
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Formats a timestamp to human-readable format with time
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} Formatted timestamp (e.g., "Jan 15, 2026 at 2:30 PM")
 */
export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Formats a relative time (e.g., "2 hours ago", "3 days ago")
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} Relative time string
 */
export function formatRelativeTime(timestamp) {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  
  return formatDate(timestamp);
}

/**
 * Checks if a status transition is allowed for properties
 * @param {import('../types/admin').ListingStatus} currentStatus - Current property status
 * @param {import('../types/admin').ListingStatus} newStatus - Desired new status
 * @returns {boolean} Whether the transition is allowed
 */
export function canTransitionPropertyStatus(currentStatus, newStatus) {
  const allowedTransitions = {
    draft: ['review'],
    review: ['published', 'draft'],
    published: ['draft']
  };

  return allowedTransitions[currentStatus]?.includes(newStatus) || false;
}

/**
 * Gets available status transitions for a property
 * @param {import('../types/admin').ListingStatus} currentStatus - Current property status
 * @returns {import('../types/admin').ListingStatus[]} Array of allowed next statuses
 */
export function getAvailablePropertyTransitions(currentStatus) {
  const allowedTransitions = {
    draft: ['review'],
    review: ['published', 'draft'],
    published: ['draft']
  };

  return allowedTransitions[currentStatus] || [];
}

/**
 * Checks if a ticket status transition is allowed
 * @param {import('../types/admin').TicketStatus} currentStatus - Current ticket status
 * @param {import('../types/admin').TicketStatus} newStatus - Desired new status
 * @returns {boolean} Whether the transition is allowed
 */
export function canTransitionTicketStatus(currentStatus, newStatus) {
  const allowedTransitions = {
    open: ['in-progress', 'resolved'],
    'in-progress': ['resolved', 'open'],
    resolved: ['open']
  };

  return allowedTransitions[currentStatus]?.includes(newStatus) || false;
}

/**
 * Gets available status transitions for a ticket
 * @param {import('../types/admin').TicketStatus} currentStatus - Current ticket status
 * @returns {import('../types/admin').TicketStatus[]} Array of allowed next statuses
 */
export function getAvailableTicketTransitions(currentStatus) {
  const allowedTransitions = {
    open: ['in-progress', 'resolved'],
    'in-progress': ['resolved', 'open'],
    resolved: ['open']
  };

  return allowedTransitions[currentStatus] || [];
}

/**
 * Gets color class for status badge
 * @param {import('../types/admin').ListingStatus | import('../types/admin').TicketStatus} status - Status value
 * @returns {string} Tailwind CSS classes for the status badge
 */
export function getStatusColor(status) {
  const colors = {
    draft: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    review: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    published: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    open: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  };

  return colors[status] || 'bg-gray-100 text-gray-800';
}

/**
 * Gets color class for priority badge
 * @param {import('../types/admin').TicketPriority} priority - Priority value
 * @returns {string} Tailwind CSS classes for the priority badge
 */
export function getPriorityColor(priority) {
  const colors = {
    low: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };

  return colors[priority] || 'bg-gray-100 text-gray-800';
}

/**
 * Capitalizes first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Formats status for display (handles hyphenated statuses)
 * @param {string} status - Status string
 * @returns {string} Formatted status
 */
export function formatStatus(status) {
  if (!status) return '';
  return status
    .split('-')
    .map(word => capitalize(word))
    .join(' ');
}
