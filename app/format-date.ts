export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const year = dateObj.getUTCFullYear();
  const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

export function formatMonthDay(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const month = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${month}/${day}`;
}

export function DateFormatter({ date }: { date: Date }) {
  return formatDate(date);
}
