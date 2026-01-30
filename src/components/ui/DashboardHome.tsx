import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import { PlaceholderPage } from './PlaceholderPage';

export const DashboardHome: React.FC = () => {
  return (
    <PlaceholderPage
      title="Dashboard Principal"
      description="Vista general de métricas y estadísticas de tu negocio"
      icon={LayoutDashboard}
    />
  );
};
