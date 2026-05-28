'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { api } from '@/lib/api';
import { Machinery, CATEGORY_LABELS } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminMachineryPage() {
  const [machinery, setMachinery] = useState<Machinery[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchMachinery = async () => {
    setLoading(true);
    try {
      const response = await api.get<Machinery[]>(`/admin/machinery?page=${page}&limit=20`, true);
      if (response.success) {
        setMachinery(response.data || []);
        setTotalPages(response.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error('Failed to fetch machinery:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMachinery(); }, [page]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this listing?')) return;
    try {
      const response = await api.delete(`/admin/machinery/${id}`, true);
      if (response.success) {
        toast.success('Listing removed.');
        fetchMachinery();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error('Failed to remove listing.');
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">Machinery Management</h1>
        <p className="text-dark-500 mt-1">Moderate and manage all machinery listings</p>
      </div>

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-dark-50 border-b border-dark-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Title</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Owner</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Category</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">City</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Price/Day</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Status</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {machinery.map((item) => (
                  <tr key={item.id} className="hover:bg-dark-50">
                    <td className="px-6 py-4 font-medium text-dark-900">{item.title}</td>
                    <td className="px-6 py-4 text-dark-600">{item.owner_name}</td>
                    <td className="px-6 py-4 text-dark-600">{CATEGORY_LABELS[item.category] || item.category}</td>
                    <td className="px-6 py-4 text-dark-600">{item.city}</td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(item.daily_rental_price)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        item.availability_status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.availability_status ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="text-red-600">
                        Remove
                      </Button>
                    </td>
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
