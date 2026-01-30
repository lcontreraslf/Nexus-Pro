import React, { useState } from 'react';
import { RotateCcw, Archive, ChevronDown, ChevronUp } from 'lucide-react';
import { IProyecto } from '../../types';

interface ProyectosCerradosGridProps {
  proyectos: IProyecto[];
  isLoading?: boolean;
}

export const ProyectosCerradosGrid: React.FC<ProyectosCerradosGridProps> = ({
  proyectos,
  isLoading,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [reopeningId, setReopeningId] = useState<string | null>(null);

  const handleReopen = (proyectoId: string) => {
    setReopeningId(proyectoId);
    setTimeout(() => {
      console.log('Reabrir proyecto:', proyectoId);
      setReopeningId(null);
    }, 1500);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-card p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-600 rounded-full animate-spin"></div>
          <p className="text-neutral-600">Cargando proyectos cerrados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card p-6 border border-neutral-200">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between mb-4 hover:bg-neutral-50 p-3 rounded-lg transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
            <Archive className="w-5 h-5 text-gray-700" strokeWidth={2} />
          </div>
          <div className="text-left">
            <h3 className="text-lg font-bold text-neutral-900">Proyectos Cerrados</h3>
            <p className="text-sm text-neutral-500">
              Histórico y referencia ({proyectos.length} proyectos)
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-neutral-600" strokeWidth={2} />
        ) : (
          <ChevronDown className="w-5 h-5 text-neutral-600" strokeWidth={2} />
        )}
      </button>

      {isExpanded && (
        <>
          {proyectos.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto mb-4 flex items-center justify-center">
                <Archive className="w-8 h-8 text-neutral-400" strokeWidth={2} />
              </div>
              <p className="text-neutral-600 font-medium mb-1">No hay proyectos cerrados</p>
              <p className="text-sm text-neutral-500">
                Los proyectos cerrados aparecerán aquí para referencia histórica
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
                      Fecha de Cierre
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                      Horas Consumidas
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {proyectos.map((proyecto) => (
                    <tr
                      key={proyecto.id}
                      className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors ${
                        reopeningId === proyecto.id ? 'opacity-50' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">
                            {proyecto.nombre}
                          </p>
                          <span className="inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 capitalize">
                            {proyecto.tipo}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <p className="text-sm text-neutral-900">{proyecto.clienteNombre}</p>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <p className="text-sm text-neutral-900">
                          {proyecto.fechaFin
                            ? new Date(proyecto.fechaFin).toLocaleDateString('es-ES', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                              })
                            : 'N/A'}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-sm font-semibold text-neutral-900">
                            {proyecto.horasConsumidas}h
                          </span>
                          <span className="text-xs text-neutral-500">
                            de {proyecto.presupuestoHoras}h
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center">
                          <button
                            onClick={() => handleReopen(proyecto.id)}
                            disabled={reopeningId === proyecto.id}
                            className="flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Reabrir proyecto"
                          >
                            <RotateCcw className="w-4 h-4" strokeWidth={2} />
                            <span>Reabrir</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {proyectos.length > 0 && (
            <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
              <span className="text-neutral-600">
                Mostrando <span className="font-semibold">{proyectos.length}</span> proyectos
                cerrados
              </span>
              <span className="text-neutral-600">
                Total horas:{' '}
                <span className="font-semibold text-neutral-900">
                  {proyectos.reduce((sum, p) => sum + p.horasConsumidas, 0)}h
                </span>
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
