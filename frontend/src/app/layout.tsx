import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/contexts/AuthContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'MedaRent - Heavy Machinery Rental Marketplace',
  description:
    "Ethiopia's first B2B heavy machinery rental marketplace. Connect with contractors, machinery owners, and operators.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1a1a1a',
                color: '#fff',
                borderRadius: '0.75rem',
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
