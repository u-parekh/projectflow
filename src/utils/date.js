import { format, formatDistanceToNowStrict } from 'date-fns';

export const formatDate = (iso) => format(new Date(iso), 'MMM d, yyyy');
export const formatDateTime = (iso) => format(new Date(iso), 'MMM d, yyyy, h:mm a');
export const formatTime = (iso) => format(new Date(iso), 'h:mm:ss a');
export function formatRelative(iso) {
  const date = new Date(iso);
  return Date.now() - date.getTime() < 60_000 ? 'just now' : `${formatDistanceToNowStrict(date)} ago`;
}

export function greetingForHour(hour = new Date().getHours()) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
