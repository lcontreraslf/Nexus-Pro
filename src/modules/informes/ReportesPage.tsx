import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { ReportFilters } from './ReportFilters';
import { ReportCharts } from './ReportCharts';
import { ReportTable } from './ReportTable';
import { useFetchReporteResumen, useFetchReporteDetalle } from '../../hooks/api/useReportes';
import { IReporteFiltros } from '../../types';

export const ReportesPage: React.FC = () => {
  const [filtros, setFiltros] = useState<Partial<IReporteFiltros>>({
    fechaInicio: new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .split('T')[0],
    fechaFin: new Date().toISOString().split('T')[0],
  });

  const { data: resumen, isLoading: isLoadingResumen } = useFetchReporteResumen(filtros);
  const { data: detalle, isLoading: isLoadingDetalle } = useFetchReporteDetalle(filtros);

  const handleFilterChange = (nuevosFiltros: any) => {
    setFiltros({
      fechaInicio: nuevosFiltros.fechaInicio,
      fechaFin: nuevosFiltros.fechaFin,
      empleadoIds: nuevosFiltros.empleadoIds,
      clienteIds: nuevosFiltros.clienteIds,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-md">
            <BarChart3 className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900">Informes y Análisis</h1>
        </div>
        <p className="text-base text-neutral-600">
          Visualiza datos estratégicos sobre rentabilidad, productividad y utilización del equipo
        </p>
      </div>

      <ReportFilters onFilterChange={handleFilterChange} />

      {isLoadingResumen ? (
        <div className="bg-white rounded-xl shadow-card p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
            <p className="text-neutral-600">Cargando datos del reporte...</p>
          </div>
        </div>
      ) : resumen ? (
        <ReportCharts data={resumen} />
      ) : null}

      {isLoadingDetalle ? (
        <div className="bg-white rounded-xl shadow-card p-12">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
            <p className="text-neutral-600">Cargando detalle de registros...</p>
          </div>
        </div>
      ) : detalle ? (
        <ReportTable data={detalle} />
      ) : null}
    </div>
  );
};
