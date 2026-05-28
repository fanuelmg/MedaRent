import { BookingStatus, MachineryCategory, CATEGORY_LABELS } from '@/types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency: 'ETB',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getCategoryLabel(category: MachineryCategory | string): string {
  return CATEGORY_LABELS[category as MachineryCategory] || category;
}

export function getStatusColor(status: BookingStatus | string): string {
  switch (status) {
    case BookingStatus.PENDING:
      return 'bg-yellow-100 text-yellow-800';
    case BookingStatus.ACCEPTED:
      return 'bg-green-100 text-green-800';
    case BookingStatus.REJECTED:
      return 'bg-red-100 text-red-800';
    case BookingStatus.COMPLETED:
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export function getImageUrl(path: string | undefined | null): string {
  if (!path) return '/placeholder-machinery.svg';
  if (path.startsWith('http')) return path;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  const baseUrl = apiUrl.replace('/api', '');
  return `${baseUrl}${path}`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
