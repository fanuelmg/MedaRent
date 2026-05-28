'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BookingForm } from '@/components/booking/BookingForm';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { PageLoader } from '@/components/ui/LoadingSpinner';
import { api } from '@/lib/api';
import { Machinery, UserRole } from '@/types';
import { formatCurrency, getCategoryLabel, getImageUrl } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';

export default function MachineryDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const [machinery, setMachinery] = useState<Machinery | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchMachinery = async () => {
      try {
        const response = await api.get<Machinery>(`/machinery/${params.id}`);
        if (response.success && response.data) {
          setMachinery(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch machinery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMachinery();
  }, [params.id]);

  if (loading) return <PageLoader />;
  if (!machinery) {
    return (
      <div className="min-h-screen bg-dark-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-dark-900">Machinery not found</h1>
        </div>
      </div>
    );
  }

  const images = machinery.images && machinery.images.length > 0
    ? machinery.images
    : [{ id: 'placeholder', image_url: '', is_primary: true, machinery_id: '', created_at: '' }];

  return (
    <div className="min-h-screen bg-dark-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card padding={false}>
              <div className="aspect-[16/9] bg-dark-100 rounded-t-xl overflow-hidden">
                <img
                  src={getImageUrl(images[selectedImage]?.image_url)}
                  alt={machinery.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/placeholder-machinery.svg';
                  }}
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {images.map((img, i) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedImage(i)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === i ? 'border-primary-500' : 'border-transparent'
                      }`}
                    >
                      <img
                        src={getImageUrl(img.image_url)}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/placeholder-machinery.svg';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </Card>

            {/* Details */}
            <Card>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-dark-900">{machinery.title}</h1>
                  <p className="text-dark-500 mt-1">{getCategoryLabel(machinery.category)}</p>
                </div>
                <Badge variant={machinery.availability_status ? 'success' : 'danger'}>
                  {machinery.availability_status ? 'Available' : 'Unavailable'}
                </Badge>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-dark-50 rounded-lg p-3">
                  <p className="text-xs text-dark-500 mb-1">Daily Rate</p>
                  <p className="text-lg font-bold text-primary-600">
                    {formatCurrency(machinery.daily_rental_price)}
                  </p>
                </div>
                <div className="bg-dark-50 rounded-lg p-3">
                  <p className="text-xs text-dark-500 mb-1">Location</p>
                  <p className="font-medium text-dark-900">{machinery.city}</p>
                </div>
                <div className="bg-dark-50 rounded-lg p-3">
                  <p className="text-xs text-dark-500 mb-1">Category</p>
                  <p className="font-medium text-dark-900">{getCategoryLabel(machinery.category)}</p>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-dark-900 mb-2">Description</h2>
                <p className="text-dark-600 whitespace-pre-line">{machinery.description}</p>
              </div>
            </Card>

            {/* Owner Info */}
            {machinery.owner_name && (
              <Card>
                <h2 className="text-lg font-semibold text-dark-900 mb-4">Owner Information</h2>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-700 font-medium text-lg">
                      {machinery.owner_name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-dark-900">{machinery.owner_name}</p>
                    {machinery.owner_phone && (
                      <p className="text-sm text-dark-500">{machinery.owner_phone}</p>
                    )}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card>
                <h2 className="text-lg font-semibold text-dark-900 mb-4">
                  Request Booking
                </h2>
                {!user ? (
                  <div className="text-center py-6">
                    <p className="text-dark-500 mb-4">Sign in to book this machinery</p>
                    <a href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                      Sign In
                    </a>
                  </div>
                ) : user.role !== UserRole.CONTRACTOR ? (
                  <div className="text-center py-6">
                    <p className="text-dark-500">Only contractors can make booking requests.</p>
                  </div>
                ) : !machinery.availability_status ? (
                  <div className="text-center py-6">
                    <p className="text-dark-500">This machinery is currently unavailable.</p>
                  </div>
                ) : (
                  <BookingForm
                    machineryId={machinery.id}
                    dailyPrice={machinery.daily_rental_price}
                  />
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
