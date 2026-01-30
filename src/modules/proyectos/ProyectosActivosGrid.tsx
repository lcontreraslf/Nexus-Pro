import React, { useState } from 'react';
import { Eye, Edit2, CheckCircle, AlertTriangle, FolderOpen } from 'lucide-react';
import { IProyecto } from '../../types';

interface ProyectosActivosGridProps {
  proyectos: IProyecto[];
  isLoading?: boolean;
  onEdit?: (proyecto: IProyecto) => void;
  onClose?: (id: string) => void;
}

export const ProyectosActivosGrid: React.FC<ProyectosActivosGridProps> = ({
  proyectos,
  isLoading,
  onEdit,
  onClose,
}) => {
  const [closingId, setClosingId] = useState<string | null>(null);

  const handleViewDetails = (proyectoId: string) => {
    console.log('Ver detalles del proyecto:', proyectoId);
  };

  const handleEdit = (proyecto: IProyecto) => {
    if (onEdit) onEdit(proyecto);
  };

  const handleClose = (proyectoId: string) => {
    if (onClose) {
      setClosingId(proyectoId);
      onClose(proyectoId);
      // Let parent handle async logic, we just trigger. 
      // We can keep spinner state if we want, but usually it re-renders.
      setClosingId(null);
    }
  };

  const calculateProgress = (horasConsumidas: number, presupuestoHoras: number) => {
    if (presupuestoHoras === 0) return 0;
    return Math.round((horasConsumidas / presupuestoHoras) * 100);
  };

  const getProgressColor = (progress: number) => {
    if (progress > 90) return 'bg-red-500';
    if (progress > 75) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  const getProgressTextColor = (progress: number) => {
    if (progress > 90) return 'text-red-700';
    if (progress > 75) return 'text-yellow-700';
    return 'text-emerald-700';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-card p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-neutral-600">Cargando proyectos activos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card-lg p-6 border-2 border-emerald-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-md">
          <FolderOpen className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-neutral-900">Proyectos Activos</h3>
          <p className="text-sm text-neutral-500">Proyectos en curso que requieren atención</p>
        </div>
      </div>

      {proyectos.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto mb-4 flex items-center justify-center">
            <FolderOpen className="w-8 h-8 text-neutral-400" strokeWidth={2} />
          </div>
          <p className="text-neutral-600 font-medium mb-1">No hay proyectos activos</p>
          <p className="text-sm text-neutral-500">
            Los proyectos activos aparecerán aquí cuando sean creados
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Nombre del Proyecto
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Cliente Asociado
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Presupuesto (Horas)
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Horas Consumidas
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Progreso</th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {proyectos.map((proyecto) => {
                const progress = calculateProgress(
                  proyecto.horasConsumidas,
                  proyecto.presupuestoHoras
                );
                const isOverBudget = progress > 90;

                return (
                  <tr
                    key={proyecto.id}
                    className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors ${closingId === proyecto.id ? 'opacity-50' : ''
                      }`}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">{proyecto.nombre}</p>
                        <span className="inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 capitalize">
                          {proyecto.tipo}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-neutral-900">{proyecto.clienteNombre}</p>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-sm font-semibold text-neutral-900">
                        {proyecto.presupuestoHoras}h
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-sm font-semibold text-neutral-900">
                        {proyecto.horasConsumidas}h
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${getProgressColor(progress)}`}
                              style={{ width: `${Math.min(progress, 100)}%` }}
                            ></div>
                          </div>
                          <span
                            className={`text-sm font-bold ${getProgressTextColor(progress)} min-w-[3rem] text-right`}
                          >
                            {progress}%
                          </span>
                        </div>
                        {isOverBudget && (
                          <div className="flex items-center space-x-1 text-xs text-red-600">
                            <AlertTriangle className="w-3 h-3" strokeWidth={2.5} />
                            <span className="font-medium">Sobrepresupuesto</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-1">
                        <button
                          onClick={() => handleViewDetails(proyecto.id)}
                          disabled={closingId === proyecto.id}
                          className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Ver detalles"
                        >
                          <Eye className="w-4 h-4" strokeWidth={2} />
                        </button>
                        <button
                          onClick={() => handleEdit(proyecto)}
                          disabled={closingId === proyecto.id}
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Editar proyecto"
                        >
                          <Edit2 className="w-4 h-4" strokeWidth={2} />
                        </button>
                        <button
                          onClick={() => handleClose(proyecto.id)}
                          disabled={closingId === proyecto.id}
                          className="p-2 rounded-lg text-green-600 hover:bg-green-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Cerrar proyecto"
                        >
                          <CheckCircle className="w-4 h-4" strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {proyectos.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            Mostrando <span className="font-semibold">{proyectos.length}</span> proyectos activos
          </span>
          <span className="text-neutral-600">
            Total horas consumidas:{' '}
            <span className="font-semibold text-emerald-700">
              {proyectos.reduce((sum, p) => sum + p.horasConsumidas, 0)}h
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
