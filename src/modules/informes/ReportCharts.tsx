import React from 'react';
import { Clock, TrendingUp, DollarSign } from 'lucide-react';
import { IReporteResumen } from '../../types';

interface ReportChartsProps {
  data: IReporteResumen;
}

export const ReportCharts: React.FC<ReportChartsProps> = ({ data }) => {
  const totalHoras = data.totalHorasFacturables + data.totalHorasNoFacturables;
  const porcentajeFacturable = totalHoras > 0
    ? Math.round((data.totalHorasFacturables / totalHoras) * 100)
    : 0;

  const getUtilizacionColor = (porcentaje: number) => {
    if (porcentaje >= 75) return 'text-emerald-600';
    if (porcentaje >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDesviacionColor = (desviacion: number) => {
    if (desviacion > 0) return 'text-emerald-600';
    if (desviacion < -10) return 'text-red-600';
    return 'text-yellow-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-neutral-900">Horas Facturables</h3>
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shadow-sm">
            <Clock className="w-6 h-6 text-emerald-700" strokeWidth={2.5} />
          </div>
        </div>

        <div className="relative">
          <div className="flex items-center justify-center h-48">
            <div className="relative w-40 h-40">
              <svg className="transform -rotate-90 w-40 h-40">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#10b981"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - porcentajeFacturable / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-neutral-900">{porcentajeFacturable}%</span>
                <span className="text-xs text-neutral-500 mt-1">Facturables</span>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-neutral-600">Facturables</span>
              </div>
              <span className="font-semibold text-neutral-900">{data.totalHorasFacturables}h</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <span className="text-neutral-600">No Facturables</span>
              </div>
              <span className="font-semibold text-neutral-900">{data.totalHorasNoFacturables}h</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-neutral-900">Tasa de Utilización</h3>
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shadow-sm">
            <TrendingUp className="w-6 h-6 text-blue-700" strokeWidth={2.5} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-8">
          <div className={`text-6xl font-bold ${getUtilizacionColor(data.utilizacionEquipo)}`}>
            {data.utilizacionEquipo}%
          </div>
          <p className="text-sm text-neutral-600 mt-4">Utilización del Equipo</p>

          <div className="w-full mt-6">
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  data.utilizacionEquipo >= 75
                    ? 'bg-emerald-500'
                    : data.utilizacionEquipo >= 50
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${data.utilizacionEquipo}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center justify-between w-full mt-3 text-xs text-neutral-500">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-neutral-900">Desviación Presupuesto</h3>
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center shadow-sm">
            <DollarSign className="w-6 h-6 text-purple-700" strokeWidth={2.5} />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-8">
          <div className={`text-6xl font-bold ${getDesviacionColor(data.desviacionPresupuestada)}`}>
            {data.desviacionPresupuestada > 0 ? '+' : ''}{data.desviacionPresupuestada}%
          </div>
          <p className="text-sm text-neutral-600 mt-4">vs. Presupuesto Inicial</p>

          <div className="w-full mt-6 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Estado:</span>
              <span className={`font-semibold ${getDesviacionColor(data.desviacionPresupuestada)}`}>
                {data.desviacionPresupuestada > 0
                  ? 'Por encima'
                  : data.desviacionPresupuestada < -10
                  ? 'Muy por debajo'
                  : 'Dentro del rango'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Impacto:</span>
              <span className={`font-semibold ${
                Math.abs(data.desviacionPresupuestada) > 15 ? 'text-red-600' : 'text-emerald-600'
              }`}>
                {Math.abs(data.desviacionPresupuestada) > 15 ? 'Alto' : 'Bajo'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
