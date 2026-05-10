import { getPriorityColor, capitalize } from '../../utils/adminHelpers';

/**
 * Badge component for displaying priority with appropriate styling
 * @param {Object} props
 * @param {import('../../types/admin').TicketPriority} props.priority - Priority value
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - Badge size
 */
export default function PriorityBadge({ priority, size = 'md' }) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${getPriorityColor(
        priority
      )} ${sizeClasses[size]}`}
    >
      {capitalize(priority)}
    </span>
  );
}
