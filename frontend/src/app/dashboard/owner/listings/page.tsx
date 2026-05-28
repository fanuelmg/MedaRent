'use client';

import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { api } from '@/lib/api';
import { Machinery, MachineryCategory, CATEGORY_LABELS } from '@/types';
import { formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';

const categoryOptions = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label }));

export default function OwnerListingsPage() {
  const [listings, setListings] = useState<Machinery[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: MachineryCategory.EXCAVATOR as string,
    city: '',
    daily_rental_price: '',
    description: '',
  });

  const fetchListings = async () => {
    try {
      const response = await api.get<Machinery[]>('/machinery/owner/my-listings?limit=50', true);
      if (response.success) setListings(response.data || []);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchListings(); }, []);

  const resetForm = () => {
    setFormData({ title: '', category: MachineryCategory.EXCAVATOR, city: '', daily_rental_price: '', description: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const data = { ...formData, daily_rental_price: parseFloat(formData.daily_rental_price) };

      if (editingId) {
        const response = await api.put(`/machinery/${editingId}`, data, true);
        if (response.success) {
          toast.success('Listing updated!');
          resetForm();
          fetchListings();
        } else {
          toast.error(response.message);
        }
      } else {
        const response = await api.post(`/machinery`, data, true);
        if (response.success) {
          toast.success('Listing created!');
          resetForm();
          fetchListings();
        } else {
          toast.error(response.message);
        }
      }
    } catch {
      toast.error('An error occurred.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (listing: Machinery) => {
    setFormData({
      title: listing.title,
      category: listing.category,
      city: listing.city,
      daily_rental_price: listing.daily_rental_price.toString(),
      description: listing.description,
    });
    setEditingId(listing.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      const response = await api.delete(`/machinery/${id}`, true);
      if (response.success) {
        toast.success('Listing deleted.');
        fetchListings();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error('Failed to delete.');
    }
  };

  const handleToggleAvailability = async (listing: Machinery) => {
    try {
      const response = await api.put(`/machinery/${listing.id}`, {
        availability_status: !listing.availability_status,
      }, true);
      if (response.success) {
        toast.success(`Listing ${!listing.availability_status ? 'activated' : 'deactivated'}.`);
        fetchListings();
      }
    } catch {
      toast.error('Failed to update.');
    }
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-dark-900">My Listings</h1>
          <p className="text-dark-500 mt-1">Manage your machinery listings</p>
        </div>
        <Button variant="primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancel' : 'New Listing'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <h2 className="text-lg font-semibold text-dark-900 mb-4">
            {editingId ? 'Edit Listing' : 'Create New Listing'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Title"
                value={formData.title}
                onChange={(e) => setFormData(f => ({ ...f, title: e.target.value }))}
                placeholder="e.g., CAT 320 Excavator"
                required
              />
              <Select
                label="Category"
                options={categoryOptions}
                value={formData.category}
                onChange={(e) => setFormData(f => ({ ...f, category: e.target.value }))}
                required
              />
              <Input
                label="City"
                value={formData.city}
                onChange={(e) => setFormData(f => ({ ...f, city: e.target.value }))}
                placeholder="e.g., Addis Ababa"
                required
              />
              <Input
                label="Daily Rental Price (ETB)"
                type="number"
                value={formData.daily_rental_price}
                onChange={(e) => setFormData(f => ({ ...f, daily_rental_price: e.target.value }))}
                placeholder="e.g., 15000"
                required
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-700 mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-dark-300 rounded-lg text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData(f => ({ ...f, description: e.target.value }))}
                placeholder="Describe the machinery, its condition, and any relevant details..."
                required
                minLength={10}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="ghost" type="button" onClick={resetForm}>Cancel</Button>
              <Button variant="primary" type="submit" loading={formLoading}>
                {editingId ? 'Update Listing' : 'Create Listing'}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card padding={false}>
        {loading ? (
          <div className="py-12"><LoadingSpinner /></div>
        ) : listings.length === 0 ? (
          <EmptyState
            title="No listings yet"
            description="Create your first machinery listing to start receiving booking requests."
            action={<Button variant="primary" onClick={() => setShowForm(true)}>Create Listing</Button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-dark-50 border-b border-dark-200">
                <tr>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Title</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Category</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">City</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Price/Day</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Status</th>
                  <th className="text-left px-6 py-3 font-medium text-dark-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100">
                {listings.map((listing) => (
                  <tr key={listing.id} className="hover:bg-dark-50">
                    <td className="px-6 py-4 font-medium text-dark-900">{listing.title}</td>
                    <td className="px-6 py-4 text-dark-600 capitalize">{CATEGORY_LABELS[listing.category] || listing.category}</td>
                    <td className="px-6 py-4 text-dark-600">{listing.city}</td>
                    <td className="px-6 py-4 font-medium">{formatCurrency(listing.daily_rental_price)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleAvailability(listing)}
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          listing.availability_status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {listing.availability_status ? 'Available' : 'Unavailable'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(listing)}>Edit</Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(listing.id)} className="text-red-600 hover:text-red-700">Delete</Button>
                      </div>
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
