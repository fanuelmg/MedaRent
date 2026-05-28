'use client';

import Link from 'next/link';
import { Machinery } from '@/types';
import { formatCurrency, getCategoryLabel, getImageUrl } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface MachineryCardProps {
  machinery: Machinery;
}

export function MachineryCard({ machinery }: MachineryCardProps) {
  return (
    <Link href={`/machinery/${machinery.id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-dark-200 overflow-hidden hover:shadow-md transition-shadow group">
        <div className="aspect-[4/3] bg-dark-100 relative overflow-hidden">
          <img
            src={getImageUrl(machinery.primary_image)}
            alt={machinery.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder-machinery.svg';
            }}
          />
          <div className="absolute top-3 left-3">
            <Badge variant={machinery.availability_status ? 'success' : 'danger'}>
              {machinery.availability_status ? 'Available' : 'Unavailable'}
            </Badge>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-dark-900 text-sm line-clamp-1 group-hover:text-primary-600 transition-colors">
              {machinery.title}
            </h3>
          </div>
          <p className="text-xs text-dark-500 mb-2">
            {getCategoryLabel(machinery.category)}
          </p>
          <div className="flex items-center text-xs text-dark-500 mb-3">
            <svg className="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            {machinery.city}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary-600">
              {formatCurrency(machinery.daily_rental_price)}
            </span>
            <span className="text-xs text-dark-400">/ day</span>
          </div>
          {machinery.owner_name && (
            <p className="text-xs text-dark-400 mt-2">by {machinery.owner_name}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
