import { useState, useEffect } from 'react';
import { X, Send, Clock, User, Mail, AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  validateResponseMessage,
  validateResolutionNote
} from '../../utils/validation';
import {
  formatTimestamp,
  formatRelativeTime,
  generateResponseId,
  getAvailableTicketTransitions
} from '../../utils/adminHelpers';
import { updateTicket, deleteTicket } from '../../services/localStorageManager';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

/**
 * Modal for viewing ticket details and managing responses
 * @param {Object} props
 * @param {import('../../types/admin').SupportTicket} props.ticket - Ticket to display
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {() => void} props.onClose - Close handler
 */
export default function TicketDetailModal({ ticket, isOpen, onClose }) {
  const [responseText, setResponseText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(ticket.status);
  const [resolutionNote, setResolutionNote] = useState('');
  const [showResolutionPrompt, setShowResolutionPrompt] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Mark ticket as read when opened
  useEffect(() => {
    if (isOpen && !ticket.isRead) {
      updateTicket(ticket.ticketId, { isRead: true });
    }
  }, [isOpen, ticket.ticketId, ticket.isRead]);

  // Reset state when ticket changes
  useEffect(() => {
    setSelectedStatus(ticket.status);
    setResponseText('');
    setResolutionNote('');
    setShowResolutionPrompt(false);
    setShowDeleteConfirm(false);
    setErrors({});
    setSuccessMessage('');
  }, [ticket]);

  const handleDeleteTicket = async () => {
    setIsSubmitting(true);
    try {
      const success = deleteTicket(ticket.ticketId);
      if (success) {
        setSuccessMessage('Ticket deleted successfully!');
        setTimeout(() => {
          onClose(); // Close modal after deletion
        }, 1000);
      } else {
        setErrors({ delete: 'Failed to delete ticket. Please try again.' });
      }
    } catch (error) {
      console.error('Error deleting ticket:', error);
      setErrors({ delete: 'An unexpected error occurred.' });
    } finally {
      setIsSubmitting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleResponseSubmit = async (e) => {
    e.preventDefault();

    // Validate response
    const validation = validateResponseMessage(responseText);
    if (!validation.valid) {
      setErrors({ response: validation.error });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Create response object
      const response = {
        responseId: generateResponseId(),
        adminId: 'admin', // In real app, this would be the logged-in admin's ID
        message: responseText,
        timestamp: new Date().toISOString()
      };

      // Update ticket with new response
      const updatedResponses = [...ticket.responses, response];
      const success = updateTicket(ticket.ticketId, {
        responses: updatedResponses
      });

      if (success) {
        setSuccessMessage('Response sent successfully!');
        setResponseText('');
        
        // Update local ticket object
        ticket.responses = updatedResponses;

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setErrors({ response: 'Failed to send response. Please try again.' });
      }
    } catch (error) {
      console.error('Error submitting response:', error);
      setErrors({ response: 'An unexpected error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    // Check if changing to resolved requires resolution note
    if (newStatus === 'resolved' && !showResolutionPrompt) {
      setShowResolutionPrompt(true);
      setSelectedStatus(newStatus);
      return;
    }

    // Validate resolution note if changing to resolved
    if (newStatus === 'resolved') {
      const validation = validateResolutionNote(resolutionNote);
      if (!validation.valid) {
        setErrors({ resolution: validation.error });
        return;
      }
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Create status change record
      const statusChange = {
        from: ticket.status,
        to: newStatus,
        timestamp: new Date().toISOString(),
        adminId: 'admin',
        note: newStatus === 'resolved' ? resolutionNote : undefined
      };

      // Update ticket
      const updates = {
        status: newStatus,
        statusHistory: [...ticket.statusHistory, statusChange]
      };

      if (newStatus === 'resolved') {
        updates.resolutionNote = resolutionNote;
      }

      const success = updateTicket(ticket.ticketId, updates);

      if (success) {
        setSuccessMessage(`Ticket status changed to ${newStatus}!`);
        setShowResolutionPrompt(false);
        setResolutionNote('');
        
        // Update local ticket object
        ticket.status = newStatus;
        ticket.statusHistory = updates.statusHistory;
        if (newStatus === 'resolved') {
          ticket.resolutionNote = resolutionNote;
        }

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setErrors({ status: 'Failed to update status. Please try again.' });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      setErrors({ status: 'An unexpected error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableTransitions = getAvailableTicketTransitions(ticket.status);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full my-8"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {ticket.subject}
                </h2>
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-mono">{ticket.ticketId}</span>
                <span>•</span>
                <span>{ticket.propertyTitle}</span>
                <span>•</span>
                <span>{formatRelativeTime(ticket.submittedAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Delete Button - Only for resolved tickets */}
              {ticket.status === 'resolved' && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                  title="Delete ticket"
                  aria-label="Delete ticket"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="m-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                <p className="text-sm text-green-700 dark:text-green-300">
                  {successMessage}
                </p>
              </div>
            </motion.div>
          )}

          <div className="p-6 space-y-6 max-h-[calc(100vh-16rem)] overflow-y-auto">
            {/* Ticket Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Contact Email</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {ticket.userContactEmail}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Submitted</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatTimestamp(ticket.submittedAt)}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Description
              </h3>
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {ticket.description}
                </p>
              </div>
            </div>

            {/* Response Thread */}
            {ticket.responses.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Response History ({ticket.responses.length})
                </h3>
                <div className="space-y-4">
                  {ticket.responses.map((response) => (
                    <div
                      key={response.responseId}
                      className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                            Admin Response
                          </span>
                        </div>
                        <span className="text-xs text-blue-600 dark:text-blue-400">
                          {formatRelativeTime(response.timestamp)}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                        {response.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resolution Note (if resolved) */}
            {ticket.status === 'resolved' && ticket.resolutionNote && (
              <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <h4 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-2">
                  Resolution Note
                </h4>
                <p className="text-sm text-green-700 dark:text-green-300">
                  {ticket.resolutionNote}
                </p>
              </div>
            )}

            {/* Status Change Section */}
            {ticket.status !== 'resolved' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Change Status
                </h3>
                <div className="flex gap-3">
                  {availableTransitions.map((status) => (
                    <button
                      key={status}
                      onClick={() => handleStatusChange(status)}
                      disabled={isSubmitting}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                    >
                      Mark as {status === 'in-progress' ? 'In Progress' : status}
                    </button>
                  ))}
                </div>
                {errors.status && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {errors.status}
                  </p>
                )}
              </div>
            )}

            {/* Resolution Note Prompt */}
            {showResolutionPrompt && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
              >
                <h4 className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
                  Add Resolution Note
                </h4>
                <textarea
                  value={resolutionNote}
                  onChange={(e) => setResolutionNote(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-yellow-300 dark:border-yellow-700 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                  placeholder="Describe how this ticket was resolved..."
                  maxLength={500}
                />
                {errors.resolution && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {errors.resolution}
                  </p>
                )}
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => handleStatusChange('resolved')}
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors font-medium"
                  >
                    Confirm Resolution
                  </button>
                  <button
                    onClick={() => {
                      setShowResolutionPrompt(false);
                      setSelectedStatus(ticket.status);
                      setResolutionNote('');
                    }}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            {/* Response Form */}
            {ticket.status !== 'resolved' && (
              <form onSubmit={handleResponseSubmit}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Send Response
                </h3>
                <textarea
                  value={responseText}
                  onChange={(e) => {
                    setResponseText(e.target.value);
                    if (errors.response) {
                      setErrors({ ...errors, response: undefined });
                    }
                  }}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none ${
                    errors.response
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Type your response to the user..."
                  maxLength={2000}
                />
                {errors.response && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                    {errors.response}
                  </p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {responseText.length}/2000 characters
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting || !responseText.trim()}
                    className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Sending...' : 'Send Response'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteConfirm && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-lg">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 max-w-md mx-4"
              >
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
                    <Trash2 className="h-8 w-8 text-red-600 dark:text-red-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Delete Ticket
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Are you sure you want to delete this ticket? This action cannot be undone.
                  </p>
                  {errors.delete && (
                    <p className="mb-4 text-sm text-red-600 dark:text-red-400">
                      {errors.delete}
                    </p>
                  )}
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDeleteTicket}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors shadow-lg shadow-red-500/30 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
