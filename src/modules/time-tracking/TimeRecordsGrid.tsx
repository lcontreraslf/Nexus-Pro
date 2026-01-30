import React, { useState } from 'react';
import { ClipboardList, Edit2, Trash2, CheckCircle } from 'lucide-react';
import { useFetchRecentTimeRecords } from '../../hooks/api/useTimeRecords';
import { useTimeTrackingStore } from '../../store/timeTrackingStore';
import { useQueryClient } from '@tanstack/react-query';
import { IRegistroTiempo } from '../../types';

interface TimeRecordsGridProps {
  onEdit?: (record: IRegistroTiempo) => void;
}

export const TimeRecordsGrid: React.FC<TimeRecordsGridProps> = ({ onEdit }) => {
  const { data: records, isLoading } = useFetchRecentTimeRecords(10);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { deleteRegistro } = useTimeTrackingStore();
  const queryClient = useQueryClient();

  const handleEdit = (recordId: string) => {
    const record = records?.find(r => r.id === recordId);
    if (record && onEdit) {
      onEdit(record);
    }
  };

  const handleDelete = async (recordId: string) => {
    if (!window.confirm('¿Estás seguro de eliminar este registro?')) return;

    setDeletingId(recordId);
    try {
      await deleteRegistro(recordId);
      await queryClient.invalidateQueries({ queryKey: ['recent-time-records'] });
    } catch (error) {
      console.error('Error al eliminar:', error);
      alert('Error al eliminar el registro');
    } finally {
      setDeletingId(null);
    }
  };

  const formatTime = (horas: number, minutos: number) => {
    if (minutos === 0) return `${horas}h`;
    return `${horas}h ${minutos}m`;
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-card p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-neutral-600">Cargando registros recientes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
            <ClipboardList className="w-5 h-5 text-emerald-700" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-neutral-900">Registros Recientes</h3>
            <p className="text-sm text-neutral-500">Últimos 10 registros de tiempo guardados</p>
          </div>
        </div>
      </div>

      {!records || records.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto mb-4 flex items-center justify-center">
            <ClipboardList className="w-8 h-8 text-neutral-400" strokeWidth={2} />
          </div>
          <p className="text-neutral-600 font-medium mb-1">No hay registros aún</p>
          <p className="text-sm text-neutral-500">
            Comienza registrando tu primer tiempo usando el formulario de arriba
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Cliente/Empresa
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Proyecto</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Fecha</th>
                <th className="text-right py-3 px-4 text-sm font-bold text-neutral-700">
                  Total de Tiempo
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">Estado</th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr
                  key={record.id}
                  className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors ${deletingId === record.id ? 'opacity-50' : ''
                    }`}
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {record.clienteNombre}
                      </p>
                      <p className="text-xs text-neutral-500 capitalize">{record.tipoNegocio}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-neutral-900">{record.proyectoNombre}</p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-neutral-900">
                      {new Date(record.fecha).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-700">
                      {formatTime(record.horas, record.minutos)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${record.estado === 'aprobado'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                        }`}
                    >
                      {record.estado === 'aprobado' && (
                        <CheckCircle className="w-3 h-3" strokeWidth={2} />
                      )}
                      <span className="capitalize">{record.estado}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleEdit(record.id)}
                        disabled={deletingId === record.id}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Editar registro"
                      >
                        <Edit2 className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
                        disabled={deletingId === record.id}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Eliminar registro"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={2} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {records && records.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
          <span className="text-neutral-600">Mostrando {records.length} registros</span>
          <span className="text-neutral-600 font-medium">
            Total:{' '}
            <span className="text-emerald-700 font-semibold">
              {records.reduce((sum, r) => sum + r.horas + r.minutos / 60, 0).toFixed(1)}h
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
