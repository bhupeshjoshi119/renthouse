/**
 * @fileoverview Type definitions for Admin Panel Management
 * This file contains JSDoc type definitions for properties, tickets, and admin-related data structures
 */

/**
 * @typedef {'draft' | 'review' | 'published'} ListingStatus
 * Status of a property listing in the admin workflow
 */

/**
 * @typedef {'open' | 'in-progress' | 'resolved'} TicketStatus
 * Status of a support ticket
 */

/**
 * @typedef {'low' | 'medium' | 'high'} TicketPriority
 * Priority level of a support ticket
 */

/**
 * @typedef {'login' | 'logout' | 'property_status_change' | 'property_edit' | 'ticket_response' | 'ticket_status_change'} AdminAction
 * Types of admin actions that can be logged
 */

/**
 * @typedef {Object} StatusChange
 * @property {ListingStatus | null} from - Previous status (null for initial status)
 * @property {ListingStatus} to - New status
 * @property {string} timestamp - ISO timestamp of the change
 * @property {string} adminId - ID of the admin who made the change
 * @property {string} [reason] - Optional reason for the status change
 */

/**
 * @typedef {Object} PropertyListing
 * @property {number} id - Unique property identifier
 * @property {string} title - Property title
 * @property {string} description - Detailed property description
 * @property {number} rent - Monthly rent amount
 * @property {number} deposit - Security deposit amount
 * @property {string} location - Full address or location description
 * @property {string} city - City name
 * @property {string} area - Area or neighborhood name
 * @property {'1BHK' | '2BHK' | '3BHK' | '4BHK'} bhk - Bedroom-Hall-Kitchen configuration
 * @property {'Apartment' | 'Villa' | 'Studio' | 'Penthouse'} propertyType - Type of property
 * @property {'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished'} furnishingType - Furnishing status
 * @property {number} sqft - Square footage
 * @property {string[]} amenities - List of amenities
 * @property {string[]} images - Array of image URLs
 * @property {string[]} rules - Property rules
 * @property {boolean} isPetFriendly - Whether pets are allowed
 * @property {string} availableFrom - ISO date string for availability
 * @property {ListingStatus} status - Current listing status
 * @property {string} createdAt - ISO timestamp of creation
 * @property {string} lastModified - ISO timestamp of last modification
 * @property {StatusChange[]} statusHistory - History of status changes
 */

/**
 * @typedef {Object} AdminResponse
 * @property {string} responseId - Unique response identifier
 * @property {string} adminId - ID of the admin who responded
 * @property {string} message - Response message content
 * @property {string} timestamp - ISO timestamp of the response
 */

/**
 * @typedef {Object} TicketStatusChange
 * @property {TicketStatus} from - Previous ticket status
 * @property {TicketStatus} to - New ticket status
 * @property {string} timestamp - ISO timestamp of the change
 * @property {string} adminId - ID of the admin who made the change
 * @property {string} [note] - Optional note about the status change
 */

/**
 * @typedef {Object} SupportTicket
 * @property {string} ticketId - Unique ticket identifier (format: TKT-YYYYMMDD-XXXX)
 * @property {string} subject - Ticket subject/title
 * @property {string} description - Detailed description of the issue
 * @property {string} userContactEmail - User's contact email
 * @property {number} propertyId - Associated property ID
 * @property {string} propertyTitle - Associated property title
 * @property {TicketStatus} status - Current ticket status
 * @property {TicketPriority} priority - Ticket priority level
 * @property {string} submittedAt - ISO timestamp of submission
 * @property {AdminResponse[]} responses - Array of admin responses
 * @property {TicketStatusChange[]} statusHistory - History of status changes
 * @property {string} [resolutionNote] - Note added when ticket is resolved
 * @property {boolean} isRead - Whether admin has read the ticket
 * @property {string} lastUpdated - ISO timestamp of last update
 */

/**
 * @typedef {Object} AdminSession
 * @property {boolean} isAuthenticated - Whether admin is authenticated
 * @property {string} sessionId - Unique session identifier
 * @property {string} loginTimestamp - ISO timestamp of login
 * @property {string} lastActivityTimestamp - ISO timestamp of last activity
 * @property {string} expiresAt - ISO timestamp when session expires
 */

/**
 * @typedef {Object} ActivityLog
 * @property {string} logId - Unique log identifier
 * @property {string} adminId - ID of the admin who performed the action
 * @property {AdminAction} action - Type of action performed
 * @property {'property' | 'ticket' | 'auth'} entityType - Type of entity affected
 * @property {string | number} entityId - ID of the affected entity
 * @property {string} timestamp - ISO timestamp of the action
 * @property {Record<string, any>} details - Additional details about the action
 */

/**
 * @typedef {Object} LocalStorageSchema
 * @property {string} version - Schema version for migrations
 * @property {PropertyListing[]} properties - Array of property listings
 * @property {SupportTicket[]} tickets - Array of support tickets
 * @property {ActivityLog[]} activityLogs - Array of activity logs
 * @property {string} lastSync - ISO timestamp of last sync
 */

/**
 * @typedef {Object} TicketSubmissionData
 * @property {string} subject - Ticket subject
 * @property {string} description - Ticket description
 * @property {string} contactEmail - User's contact email
 * @property {TicketPriority} priority - Ticket priority
 */

export {};
