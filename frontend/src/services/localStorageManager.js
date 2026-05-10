/**
 * @fileoverview LocalStorage manager for admin panel data persistence
 * Handles CRUD operations for properties, tickets, and activity logs
 */

// Storage keys
const STORAGE_KEYS = {
  PROPERTIES: 'admin_properties',
  TICKETS: 'admin_tickets',
  ACTIVITY_LOGS: 'admin_activity_logs',
  SCHEMA_VERSION: 'admin_schema_version',
  LAST_SYNC: 'admin_last_sync'
};

const CURRENT_SCHEMA_VERSION = '1.0.0';
const MAX_ACTIVITY_LOGS = 1000;

/**
 * Checks if localStorage is available
 * @returns {boolean} Whether localStorage is available
 */
function isLocalStorageAvailable() {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    console.error('localStorage is not available:', e);
    return false;
  }
}

/**
 * Safely parses JSON from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if parsing fails
 * @returns {any} Parsed data or default value
 */
function safeGetItem(key, defaultValue = null) {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage not available, returning default value');
    return defaultValue;
  }

  try {
    const item = localStorage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error parsing localStorage key "${key}":`, error);
    return defaultValue;
  }
}

/**
 * Safely sets JSON data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 * @returns {boolean} Whether the operation succeeded
 */
function safeSetItem(key, value) {
  if (!isLocalStorageAvailable()) {
    console.warn('localStorage not available, data not persisted');
    return false;
  }

  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Gets all support tickets from localStorage
 * @returns {import('../types/admin').SupportTicket[]} Array of tickets
 */
export function getTickets() {
  return safeGetItem(STORAGE_KEYS.TICKETS, []);
}

/**
 * Saves support tickets to localStorage
 * @param {import('../types/admin').SupportTicket[]} tickets - Tickets to save
 * @returns {boolean} Whether the operation succeeded
 */
export function saveTickets(tickets) {
  const success = safeSetItem(STORAGE_KEYS.TICKETS, tickets);
  if (success) {
    safeSetItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
  }
  return success;
}

/**
 * Gets a single ticket by ID
 * @param {string} ticketId - Ticket ID to find
 * @returns {import('../types/admin').SupportTicket | null} Ticket or null if not found
 */
export function getTicketById(ticketId) {
  const tickets = getTickets();
  return tickets.find(ticket => ticket.ticketId === ticketId) || null;
}

/**
 * Adds a new support ticket
 * @param {import('../types/admin').SupportTicket} ticket - Ticket to add
 * @returns {boolean} Whether the operation succeeded
 */
export function addTicket(ticket) {
  const tickets = getTickets();
  tickets.push(ticket);
  return saveTickets(tickets);
}

/**
 * Updates an existing support ticket
 * @param {string} ticketId - ID of ticket to update
 * @param {Partial<import('../types/admin').SupportTicket>} updates - Fields to update
 * @returns {boolean} Whether the operation succeeded
 */
export function updateTicket(ticketId, updates) {
  const tickets = getTickets();
  const index = tickets.findIndex(ticket => ticket.ticketId === ticketId);
  
  if (index === -1) {
    console.error(`Ticket with ID ${ticketId} not found`);
    return false;
  }

  tickets[index] = {
    ...tickets[index],
    ...updates,
    lastUpdated: new Date().toISOString()
  };

  return saveTickets(tickets);
}

/**
 * Deletes a support ticket
 * @param {string} ticketId - ID of ticket to delete
 * @returns {boolean} Whether the operation succeeded
 */
export function deleteTicket(ticketId) {
  const tickets = getTickets();
  const filtered = tickets.filter(ticket => ticket.ticketId !== ticketId);
  
  if (filtered.length === tickets.length) {
    console.error(`Ticket with ID ${ticketId} not found`);
    return false;
  }

  return saveTickets(filtered);
}

/**
 * Gets all property listings from localStorage
 * @returns {import('../types/admin').PropertyListing[]} Array of properties
 */
export function getProperties() {
  return safeGetItem(STORAGE_KEYS.PROPERTIES, []);
}

/**
 * Saves property listings to localStorage
 * @param {import('../types/admin').PropertyListing[]} properties - Properties to save
 * @returns {boolean} Whether the operation succeeded
 */
export function saveProperties(properties) {
  const success = safeSetItem(STORAGE_KEYS.PROPERTIES, properties);
  if (success) {
    safeSetItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
  }
  return success;
}

/**
 * Gets a single property by ID
 * @param {number} propertyId - Property ID to find
 * @returns {import('../types/admin').PropertyListing | null} Property or null if not found
 */
export function getPropertyById(propertyId) {
  const properties = getProperties();
  return properties.find(property => property.id === propertyId) || null;
}

/**
 * Updates an existing property
 * @param {number} propertyId - ID of property to update
 * @param {Partial<import('../types/admin').PropertyListing>} updates - Fields to update
 * @returns {boolean} Whether the operation succeeded
 */
export function updateProperty(propertyId, updates) {
  const properties = getProperties();
  const index = properties.findIndex(property => property.id === propertyId);
  
  if (index === -1) {
    console.error(`Property with ID ${propertyId} not found`);
    return false;
  }

  properties[index] = {
    ...properties[index],
    ...updates,
    lastModified: new Date().toISOString()
  };

  return saveProperties(properties);
}

/**
 * Gets all activity logs from localStorage
 * @returns {import('../types/admin').ActivityLog[]} Array of activity logs
 */
export function getActivityLogs() {
  return safeGetItem(STORAGE_KEYS.ACTIVITY_LOGS, []);
}

/**
 * Saves activity logs to localStorage (maintains max limit)
 * @param {import('../types/admin').ActivityLog[]} logs - Logs to save
 * @returns {boolean} Whether the operation succeeded
 */
export function saveActivityLogs(logs) {
  // Keep only the most recent MAX_ACTIVITY_LOGS entries
  const trimmedLogs = logs.slice(-MAX_ACTIVITY_LOGS);
  return safeSetItem(STORAGE_KEYS.ACTIVITY_LOGS, trimmedLogs);
}

/**
 * Adds a new activity log entry
 * @param {import('../types/admin').ActivityLog} log - Log entry to add
 * @returns {boolean} Whether the operation succeeded
 */
export function addActivityLog(log) {
  const logs = getActivityLogs();
  logs.push(log);
  return saveActivityLogs(logs);
}

/**
 * Gets the current schema version
 * @returns {string} Schema version
 */
export function getSchemaVersion() {
  return safeGetItem(STORAGE_KEYS.SCHEMA_VERSION, '0.0.0');
}

/**
 * Sets the schema version
 * @param {string} version - Version to set
 * @returns {boolean} Whether the operation succeeded
 */
export function setSchemaVersion(version) {
  return safeSetItem(STORAGE_KEYS.SCHEMA_VERSION, version);
}

/**
 * Migrates data to current schema version if needed
 * @returns {boolean} Whether migration was performed
 */
export function migrateSchema() {
  const currentVersion = getSchemaVersion();
  
  if (currentVersion === CURRENT_SCHEMA_VERSION) {
    return false; // No migration needed
  }

  console.log(`Migrating schema from ${currentVersion} to ${CURRENT_SCHEMA_VERSION}`);

  // Add migration logic here as schema evolves
  // For now, just update the version
  setSchemaVersion(CURRENT_SCHEMA_VERSION);
  
  return true;
}

/**
 * Initializes localStorage with schema version check
 */
export function initializeStorage() {
  if (!isLocalStorageAvailable()) {
    console.error('localStorage is not available. Data will not persist.');
    return;
  }

  migrateSchema();
  
  // Initialize empty arrays if not present
  if (!localStorage.getItem(STORAGE_KEYS.TICKETS)) {
    saveTickets([]);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROPERTIES)) {
    saveProperties([]);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOGS)) {
    saveActivityLogs([]);
  }
}

/**
 * Clears all admin data from localStorage (use with caution)
 * @returns {boolean} Whether the operation succeeded
 */
export function clearAllData() {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    localStorage.removeItem(STORAGE_KEYS.TICKETS);
    localStorage.removeItem(STORAGE_KEYS.PROPERTIES);
    localStorage.removeItem(STORAGE_KEYS.ACTIVITY_LOGS);
    localStorage.removeItem(STORAGE_KEYS.LAST_SYNC);
    console.log('All admin data cleared from localStorage');
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

/**
 * Gets statistics about stored data
 * @returns {Object} Statistics object
 */
export function getStorageStats() {
  return {
    ticketCount: getTickets().length,
    propertyCount: getProperties().length,
    activityLogCount: getActivityLogs().length,
    schemaVersion: getSchemaVersion(),
    lastSync: safeGetItem(STORAGE_KEYS.LAST_SYNC, null)
  };
}
