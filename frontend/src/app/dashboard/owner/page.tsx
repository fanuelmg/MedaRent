'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { api } from '@/lib/api';
import { Machinery, Booking, BookingStatus } from '@/types';

export default function OwnerDashboard() {
  const [listings, setListings] = useState<Machinery[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [listingsRes, bookingsRes] = await Promise.all([
          api.get<Machinery[]>('/machinery/owner/my-listings?limit=50', true),
          api.get<Booking[]>('/bookings/owner/requests?limit=50', true),
        ]);
        if (listingsRes.success) setListings(listingsRes.data || []);
        if (bookingsRes.success) setBookings(bookingsRes.data || []);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="py-12"><LoadingSpinner size="lg" /></div>
      </DashboardLayout>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === BookingStatus.PENDING).length;
  const revenue = bookings
    .filter(b => b.status === BookingStatus.COMPLETED || b.status === BookingStatus.ACCEPTED)
    .reduce((sum, b) => sum + b.total_price, 0);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">Owner Dashboard</h1>
          <p className="text-dark-500 mt-1">Manage your machinery and bookings</p>
        </div>
        <Link href="/dashboard/owner/listings">
          <Button variant="primary">Add Listing</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Listings" value={listings.length} color="primary" />
        <StatCard title="Active Listings" value={listings.filter(l => l.availability_status).length} color="green" />
        <StatCard title="Pending Requests" value={pendingBookings} color="yellow" />
        <StatCard title="Est. Revenue" value={`ETB ${revenue.toLocaleString()}`} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-900">Recent Listings</h2>
            <Link href="/dashboard/owner/listings">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {listings.slice(0, 5).map((listing) => (
              <div key={listing.id} className="bg-white rounded-lg border border-dark-200 p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900">{listing.title}</p>
                  <p className="text-sm text-dark-500">{listing.city} &middot; ETB {listing.daily_rental_price.toLocaleString()}/day</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${listing.availability_status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {listing.availability_status ? 'Active' : 'Inactive'}
                </span>
              </div>
            ))}
            {listings.length === 0 && (
              <p className="text-dark-500 text-center py-8">No listings yet. Create your first listing!</p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-dark-900">Recent Booking Requests</h2>
            <Link href="/dashboard/owner/bookings">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {bookings.slice(0, 5).map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg border border-dark-200 p-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-dark-900">{booking.machinery_title}</p>
                  <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    booking.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    booking.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>{booking.status}</span>
                </div>
                <p className="text-sm text-dark-500">by {booking.contractor_name} &middot; ETB {booking.total_price.toLocaleString()}</p>
              </div>
            ))}
            {bookings.length === 0 && (
              <p className="text-dark-500 text-center py-8">No booking requests yet.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
