'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, StatCard } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { Booking, BookingStatus } from '@/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

export default function ContractorDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get<Booking[]>('/bookings/my-bookings?limit=5', true);
        if (response.success) {
          setBookings(response.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch bookings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === BookingStatus.PENDING).length,
    accepted: bookings.filter((b) => b.status === BookingStatus.ACCEPTED).length,
    completed: bookings.filter((b) => b.status === BookingStatus.COMPLETED).length,
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">Contractor Dashboard</h1>
        <p className="text-dark-500 mt-1">Manage your bookings and find machinery</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Bookings" value={stats.total} color="primary" />
        <StatCard title="Pending" value={stats.pending} color="yellow" />
        <StatCard title="Accepted" value={stats.accepted} color="green" />
        <StatCard title="Completed" value={stats.completed} color="blue" />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-dark-900">Recent Bookings</h2>
        <Link href="/dashboard/contractor/bookings">
          <Button variant="ghost" size="sm">View All</Button>
        </Link>
      </div>

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : bookings.length === 0 ? (
          <EmptyState
            title="No bookings yet"
            description="Browse the marketplace to find and book machinery."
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
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Dates</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Total</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-dark-50">
                    <td className="px-6 py-4 font-medium text-dark-900">{booking.machinery_title}</td>
                    <td className="px-6 py-4 text-dark-600">
                      {formatDate(booking.start_date)} - {formatDate(booking.end_date)}
                    </td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(booking.total_price)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
