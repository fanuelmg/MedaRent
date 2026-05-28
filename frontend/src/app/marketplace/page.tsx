'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MachineryCard } from '@/components/machinery/MachineryCard';
import { SearchFilters } from '@/components/machinery/SearchFilters';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { Machinery } from '@/types';

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const [machinery, setMachinery] = useState<Machinery[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    city: searchParams.get('city') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
  });

  const fetchMachinery = useCallback(async (currentPage: number = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set('search', filters.search);
      if (filters.category) params.set('category', filters.category);
      if (filters.city) params.set('city', filters.city);
      if (filters.min_price) params.set('min_price', filters.min_price);
      if (filters.max_price) params.set('max_price', filters.max_price);
      params.set('page', currentPage.toString());
      params.set('limit', '12');

      const response = await api.get<Machinery[]>(`/machinery/search?${params.toString()}`);
      if (response.success) {
        setMachinery(response.data || []);
        setTotalPages(response.pagination?.totalPages || 1);
        setTotal(response.pagination?.total || 0);
      }
    } catch (error) {
      console.error('Failed to fetch machinery:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchMachinery(page);
  }, [page, fetchMachinery]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    setPage(1);
    fetchMachinery(1);
  };

  const handleReset = () => {
    setFilters({ search: '', category: '', city: '', min_price: '', max_price: '' });
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-dark-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-dark-900">
            Browse Machinery
          </h1>
          <p className="text-dark-500 mt-1">
            {total} machines available for rent
          </p>
        </div>

        <div className="mb-6">
          <SearchFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onSearch={handleSearch}
            onReset={handleReset}
          />
        </div>

        {loading ? (
          <div className="py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : machinery.length === 0 ? (
          <EmptyState
            title="No machinery found"
            description="Try adjusting your search filters or check back later."
            action={
              <Button variant="primary" onClick={handleReset}>
                Clear Filters
              </Button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {machinery.map((item) => (
                <MachineryCard key={item.id} machinery={item} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-4 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-dark-600">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <MarketplaceContent />
    </Suspense>
  );
}
