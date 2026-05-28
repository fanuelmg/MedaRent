'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { api } from '@/lib/api';
import { User } from '@/types';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get<User[]>(`/admin/users?page=${page}&limit=20`, true);
      if (response.success) {
        setUsers(response.data || []);
        setTotalPages(response.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const handleToggleStatus = async (userId: string) => {
    try {
      const response = await api.patch(`/admin/users/${userId}/toggle-status`, {}, true);
      if (response.success) {
        toast.success('User status updated.');
        fetchUsers();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error('Failed to update user.');
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-dark-900">User Management</h1>
        <p className="text-dark-500 mt-1">View and manage platform users</p>
      </div>

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-dark-50 border-b border-dark-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Name</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Email</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Phone</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Role</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Status</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Joined</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-dark-50">
                    <td className="px-6 py-4 font-medium text-dark-900">{user.full_name}</td>
                    <td className="px-6 py-4 text-dark-600">{user.email}</td>
                    <td className="px-6 py-4 text-dark-600">{user.phone_number}</td>
                    <td className="px-6 py-4">
                      <span className="capitalize text-dark-700 bg-dark-100 px-2 py-0.5 rounded text-xs font-medium">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-dark-500">{formatDate(user.created_at)}</td>
                    <td className="px-6 py-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(user.id)}
                        className={user.is_active ? 'text-red-600' : 'text-green-600'}
                      >
                        {user.is_active ? 'Deactivate' : 'Activate'}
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
