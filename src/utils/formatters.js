import { format, formatDistanceToNow } from 'date-fns';

export function formatDate(dateString) {
  if (!dateString) return '—';
  return format(new Date(dateString), 'MMM d, yyyy');
}

export function formatDateTime(dateString) {
  if (!dateString) return '—';
  return format(new Date(dateString), 'MMM d, yyyy h:mm a');
}

export function timeAgo(dateString) {
  if (!dateString) return '—';
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

export function formatNumber(num) {
  if (num == null) return '0';
  return new Intl.NumberFormat().format(num);
}

export function formatPercentage(value, total) {
  if (!total) return '0%';
  return `${((value / total) * 100).toFixed(1)}%`;
}

export function truncate(str, maxLength = 80) {
  if (!str || str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}…`;
}
