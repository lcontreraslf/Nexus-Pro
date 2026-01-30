import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
  icon: Icon,
}) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent-100 to-primary-100 flex items-center justify-center">
          <Icon className="w-12 h-12 text-accent-700" />
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-3">{title}</h1>
        <p className="text-neutral-600 mb-6">{description}</p>
        <div className="inline-block px-4 py-2 bg-accent-50 text-accent-700 rounded-lg text-sm font-medium">
          Módulo en Desarrollo
        </div>
      </div>
    </div>
  );
};
