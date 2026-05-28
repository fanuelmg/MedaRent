'use client';

import { MachineryCategory, CATEGORY_LABELS } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';

interface SearchFiltersProps {
  filters: {
    search: string;
    category: string;
    city: string;
    min_price: string;
    max_price: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

const categoryOptions = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

const cityOptions = [
  'Addis Ababa',
  'Dire Dawa',
  'Adama',
  'Hawassa',
  'Bahir Dar',
  'Mekelle',
  'Jimma',
  'Gondar',
  'Dessie',
  'Harar',
].map((city) => ({ value: city, label: city }));

export function SearchFilters({
  filters,
  onFilterChange,
  onSearch,
  onReset,
}: SearchFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-dark-200 p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="lg:col-span-2">
          <Input
            placeholder="Search machinery..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          />
        </div>
        <Select
          options={categoryOptions}
          placeholder="All Categories"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        />
        <Select
          options={cityOptions}
          placeholder="All Cities"
          value={filters.city}
          onChange={(e) => onFilterChange('city', e.target.value)}
        />
        <Input
          type="number"
          placeholder="Min Price"
          value={filters.min_price}
          onChange={(e) => onFilterChange('min_price', e.target.value)}
        />
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Max Price"
            value={filters.max_price}
            onChange={(e) => onFilterChange('max_price', e.target.value)}
          />
        </div>
      </div>
      <div className="flex justify-end space-x-3 mt-4">
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset
        </Button>
        <Button variant="primary" size="sm" onClick={onSearch}>
          Search
        </Button>
      </div>
    </div>
  );
}
