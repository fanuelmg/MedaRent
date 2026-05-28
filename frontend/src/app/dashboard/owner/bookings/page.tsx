'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { api } from '@/lib/api';
import { Booking, BookingStatus } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function OwnerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const response = await api.get<Booking[]>('/bookings/owner/requests?limit=50', true);
      if (response.success) setBookings(response.data || []);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleStatusUpdate = async (bookingId: string, status: 'accepted' | 'rejected' | 'completed') => {
    setUpdatingId(bookingId);
    try {
      const response = await api.patch(`/bookings/${bookingId}/status`, { status }, true);
      if (response.success) {
        toast.success(`Booking ${status}.`);
        fetchBookings();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error('Failed to update booking.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">Booking Requests</h1>
        <p className="text-dark-500 mt-1">Manage incoming booking requests</p>
      </div>

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : bookings.length === 0 ? (
          <EmptyState title="No booking requests" description="You will see booking requests here once contractors request your machinery." />
        ) : (
          <div className="divide-y divide-dark-200">
            {bookings.map((booking) => (
              <div key={booking.id} className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-dark-900">{booking.machinery_title}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-dark-600">
                      <div>
                        <span className="text-dark-400">Contractor:</span>{' '}
                        <span className="font-medium">{booking.contractor_name}</span>
                        {booking.contractor_phone && (
                          <span className="ml-2 text-dark-400">({booking.contractor_phone})</span>
                        )}
                      </div>
                      <div>
                        <span className="text-dark-400">Dates:</span>{' '}
                        {formatDate(booking.start_date)} - {formatDate(booking.end_date)}
                      </div>
                      <div>
                        <span className="text-dark-400">Total:</span>{' '}
                        <span className="font-semibold text-dark-900">{formatCurrency(booking.total_price)}</span>
                      </div>
                    </div>
                    {booking.message && (
                      <p className="mt-2 text-sm text-dark-500 bg-dark-50 rounded p-2">
                        &quot;{booking.message}&quot;
                      </p>
                    )}
                  </div>

                  {booking.status === BookingStatus.PENDING && (
                    <div className="flex space-x-2 flex-shrink-0">
                      <Button
                        variant="primary"
                        size="sm"
                        loading={updatingId === booking.id}
                        onClick={() => handleStatusUpdate(booking.id, 'accepted')}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        loading={updatingId === booking.id}
                        onClick={() => handleStatusUpdate(booking.id, 'rejected')}
                      >
                        Reject
                      </Button>
                    </div>
                  )}

                  {booking.status === BookingStatus.ACCEPTED && (
                    <Button
                      variant="secondary"
                      size="sm"
                      loading={updatingId === booking.id}
                      onClick={() => handleStatusUpdate(booking.id, 'completed')}
                    >
                      Mark Completed
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
