'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { UserRole } from '@/types';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    email: '',
    password: '',
    role: UserRole.CONTRACTOR as UserRole,
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await register(formData);
      if (result.success) {
        toast.success('Account created successfully!');
        if (formData.role === UserRole.OWNER) {
          router.push('/dashboard/owner');
        } else {
          router.push('/marketplace');
        }
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold text-dark-900">
              Meda<span className="text-primary-600">Rent</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-dark-900">Create your account</h1>
          <p className="text-dark-500 mt-2">Join Ethiopia&apos;s machinery marketplace</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-dark-200 p-6 sm:p-8">
          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, role: UserRole.CONTRACTOR }))}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                formData.role === UserRole.CONTRACTOR
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-dark-200 text-dark-600 hover:border-dark-300'
              }`}
            >
              <svg className="w-6 h-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <span className="text-sm font-medium">Contractor</span>
              <p className="text-xs mt-1 opacity-70">I need machinery</p>
            </button>
            <button
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, role: UserRole.OWNER }))}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                formData.role === UserRole.OWNER
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-dark-200 text-dark-600 hover:border-dark-300'
              }`}
            >
              <svg className="w-6 h-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              <span className="text-sm font-medium">Machinery Owner</span>
              <p className="text-xs mt-1 opacity-70">I have equipment</p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              name="full_name"
              placeholder="Abebe Kebede"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
            <Input
              label="Phone Number"
              name="phone_number"
              placeholder="+251911234567"
              value={formData.phone_number}
              onChange={handleChange}
              required
            />
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-dark-500 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
