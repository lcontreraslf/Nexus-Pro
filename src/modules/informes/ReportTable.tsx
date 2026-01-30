import React from 'react';
import { Download, FileText } from 'lucide-react';
import { IReporteDetalle } from '../../types';

interface ReportTableProps {
  data: IReporteDetalle[];
}

export const ReportTable: React.FC<ReportTableProps> = ({ data }) => {
  const handleExport = () => {
    const csvContent = [
      ['Fecha', 'Empleado', 'Cliente', 'Tarea', 'Horas', 'Facturable', 'Tipo Negocio'],
      ...data.map((row) => [
        row.fecha,
        row.empleadoNombre,
        row.clienteNombre,
        row.tarea,
        row.horasRegistradas.toString(),
        row.isFacturable ? 'Sí' : 'No',
        row.tipoNegocio,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte_detallado_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-700" strokeWidth={2} />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">Detalle de Registros</h3>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors shadow-sm"
        >
          <Download className="w-4 h-4" strokeWidth={2} />
          <span>Exportar CSV</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-neutral-200">
              <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Fecha</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Empleado</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Cliente</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Tarea</th>
              <th className="text-right py-3 px-4 text-sm font-bold text-neutral-700">Horas</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">Facturable</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-sm text-neutral-500">
                  No hay datos disponibles para los filtros seleccionados
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-neutral-900">
                    {new Date(row.fecha).toLocaleDateString('es-ES')}
                  </td>
                  <td className="py-3 px-4 text-sm text-neutral-900 font-medium">
                    {row.empleadoNombre}
                  </td>
                  <td className="py-3 px-4 text-sm text-neutral-900">{row.clienteNombre}</td>
                  <td className="py-3 px-4 text-sm text-neutral-600">{row.tarea}</td>
                  <td className="py-3 px-4 text-sm text-neutral-900 text-right font-semibold">
                    {row.horasRegistradas}h
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        row.isFacturable
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {row.isFacturable ? 'Sí' : 'No'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 capitalize">
                      {row.tipoNegocio}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data.length > 0 && (
        <div className="mt-4 flex items-center justify-between text-sm text-neutral-600">
          <span>Mostrando {data.length} registros</span>
          <span>Total de horas: {data.reduce((sum, row) => sum + row.horasRegistradas, 0).toFixed(1)}h</span>
        </div>
      )}
    </div>
  );
};
