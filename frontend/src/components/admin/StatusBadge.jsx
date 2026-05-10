import { getStatusColor, formatStatus } from '../../utils/adminHelpers';

/**
 * Badge component for displaying status with appropriate styling
 * @param {Object} props
 * @param {import('../../types/admin').ListingStatus | import('../../types/admin').TicketStatus} props.status - Status value
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Badge size
 */
export default function StatusBadge({ status, size = 'md' }) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${getStatusColor(
        status
      )} ${sizeClasses[size]}`}
    >
      {formatStatus(status)}
    </span>
  );
}
