'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { Booking } from '@/types';
import toast from 'react-hot-toast';

interface BookingFormProps {
  machineryId: string;
  dailyPrice: number;
  onSuccess?: (booking: Booking) => void;
}

export function BookingForm({ machineryId, dailyPrice, onSuccess }: BookingFormProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const days = calculateDays();
  const totalPrice = days * dailyPrice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post<Booking>(
        '/bookings',
        { machinery_id: machineryId, start_date: startDate, end_date: endDate, message },
        true
      );

      if (response.success && response.data) {
        toast.success('Booking request submitted!');
        setStartDate('');
        setEndDate('');
        setMessage('');
        onSuccess?.(response.data);
      } else {
        toast.error(response.message || 'Failed to submit booking.');
      }
    } catch {
      toast.error('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Start Date"
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        min={today}
        required
      />
      <Input
        label="End Date"
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        min={startDate || today}
        required
      />
      <div>
        <label className="block text-sm font-medium text-dark-700 mb-1">
          Message (optional)
        </label>
        <textarea
          className="w-full px-3 py-2 border border-dark-300 rounded-lg text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          rows={3}
          placeholder="Any special requirements or notes..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
        />
      </div>

      {days > 0 && (
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="flex justify-between text-sm text-dark-600 mb-1">
            <span>Daily Rate</span>
            <span>ETB {dailyPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm text-dark-600 mb-2">
            <span>Duration</span>
            <span>{days} day{days > 1 ? 's' : ''}</span>
          </div>
          <div className="border-t border-primary-200 pt-2 flex justify-between font-semibold text-dark-900">
            <span>Total</span>
            <span>ETB {totalPrice.toLocaleString()}</span>
          </div>
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
        Submit Booking Request
      </Button>
    </form>
  );
}
