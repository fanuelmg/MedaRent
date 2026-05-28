'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { Booking } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import Link from 'next/link';

export default function ContractorBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      try {
        const response = await api.get<Booking[]>(`/bookings/my-bookings?page=${page}&limit=20`, true);
        if (response.success) {
          setBookings(response.data || []);
          setTotalPages(response.pagination?.totalPages || 1);
        }
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [page]);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">My Bookings</h1>
        <p className="text-dark-500 mt-1">Track all your booking requests</p>
      </div>

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No bookings yet"
            description="Browse the marketplace to find machinery."
            action={
              <Link href="/marketplace">
                <Button variant="primary">Browse Machinery</Button>
              </Link>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-dark-50 border-b border-dark-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Machinery</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Owner</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Dates</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Total</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Status</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-dark-50">
                    <td className="px-6 py-4 font-medium text-dark-900">{booking.machinery_title}</td>
                    <td className="px-6 py-4 text-dark-600">{booking.owner_name}</td>
                    <td className="px-6 py-4 text-dark-600">
                      {formatDate(booking.start_date)} - {formatDate(booking.end_date)}
                    </td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(booking.total_price)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-dark-500">{formatDate(booking.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-4 p-4 border-t border-dark-200">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <span className="text-sm text-dark-600">Page {page} of {totalPages}</span>
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
