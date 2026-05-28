import { ReactNode } from 'react';
import { classNames } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: boolean;
}

export function Card({ children, className, padding = true }: CardProps) {
  return (
    <div
      className={classNames(
        'bg-white rounded-xl shadow-sm border border-dark-200',
        padding && 'p-6',
        className
      )}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: string;
  color?: 'primary' | 'green' | 'blue' | 'red' | 'yellow';
}

export function StatCard({ title, value, icon, color = 'primary' }: StatCardProps) {
  const colors = {
    primary: 'bg-primary-50 text-primary-600',
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    red: 'bg-red-50 text-red-600',
    yellow: 'bg-yellow-50 text-yellow-600',
  };

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-dark-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-dark-900 mt-1">{value}</p>
        </div>
        {icon && (
          <div className={classNames('p-3 rounded-lg', colors[color])}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}
