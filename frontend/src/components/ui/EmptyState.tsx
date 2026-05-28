import { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      {icon && <div className="mx-auto mb-4 text-dark-400">{icon}</div>}
      <h3 className="text-lg font-medium text-dark-900 mb-2">{title}</h3>
      <p className="text-dark-500 mb-6 max-w-md mx-auto">{description}</p>
      {action}
    </div>
  );
}
