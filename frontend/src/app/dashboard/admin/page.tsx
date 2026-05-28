'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/Card';
import { Card } from '@/components/ui/Card';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { api } from '@/lib/api';
import { DashboardStats } from '@/types';
import { getCategoryLabel } from '@/lib/utils';

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get<DashboardStats>('/admin/dashboard', true);
        if (response.success && response.data) {
          setStats(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="py-12"><LoadingSpinner size="lg" /></div>
      </DashboardLayout>
    );
  }

  if (!stats) return null;

  const totalUsers = stats.users.reduce((sum, u) => sum + parseInt(String(u.count)), 0);
  const contractors = stats.users.find(u => u.role === 'contractor')?.count || 0;
  const owners = stats.users.find(u => u.role === 'owner')?.count || 0;

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">Admin Dashboard</h1>
        <p className="text-dark-500 mt-1">Platform overview and management</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Users" value={totalUsers} color="primary" />
        <StatCard title="Contractors" value={contractors} color="blue" />
        <StatCard title="Owners" value={owners} color="green" />
        <StatCard title="Total Machinery" value={stats.totalMachinery} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookings by Status */}
        <Card>
          <h2 className="text-lg font-semibold text-dark-900 mb-4">Bookings Overview</h2>
          <div className="space-y-3">
            {stats.bookingsByStatus.map((item) => {
              const colors: Record<string, string> = {
                pending: 'bg-yellow-500',
                accepted: 'bg-green-500',
                rejected: 'bg-red-500',
                completed: 'bg-blue-500',
              };
              const percentage = stats.totalBookings > 0
                ? (parseInt(String(item.count)) / stats.totalBookings) * 100
                : 0;
              return (
                <div key={item.status}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize text-dark-700">{item.status}</span>
                    <span className="text-dark-500">{item.count}</span>
                  </div>
                  <div className="w-full bg-dark-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${colors[item.status] || 'bg-dark-400'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {stats.bookingsByStatus.length === 0 && (
              <p className="text-dark-500 text-center py-4">No bookings yet</p>
            )}
          </div>
        </Card>

        {/* Machinery by Category */}
        <Card>
          <h2 className="text-lg font-semibold text-dark-900 mb-4">Machinery by Category</h2>
          <div className="space-y-3">
            {stats.machineryByCategory.map((item) => {
              const percentage = stats.totalMachinery > 0
                ? (parseInt(String(item.count)) / stats.totalMachinery) * 100
                : 0;
              return (
                <div key={item.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-dark-700">{getCategoryLabel(item.category)}</span>
                    <span className="text-dark-500">{item.count}</span>
                  </div>
                  <div className="w-full bg-dark-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-primary-500" style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
            {stats.machineryByCategory.length === 0 && (
              <p className="text-dark-500 text-center py-4">No machinery yet</p>
            )}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
