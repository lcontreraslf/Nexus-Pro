import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Clock } from 'lucide-react';
import { timeTrackerSchema, TimeTrackerFormData } from '../../utils/schemas';
import { useFetchClientes } from '../../hooks/api/useClientes';
import { useTimeTrackingStore } from '../../store/timeTrackingStore';
import { useQueryClient } from '@tanstack/react-query';

const tiposNegocio = [
  { value: 'auditoria', label: 'Auditoría' },
  { value: 'consultoria', label: 'Consultoría' },
  { value: 'contabilidad', label: 'Contabilidad' },
  { value: 'fiscal', label: 'Fiscal' },
  { value: 'otros', label: 'Otros' },
];

const actividadesRealizadas = [
  { value: 'operacion_renta', label: 'Operación Renta' },
  { value: 'despejar_observacion_sii', label: 'Despejar Observación SII' },
  { value: 'otros', label: 'Otros' },
];

import { IRegistroTiempo } from '../../types';

interface TimeTrackerFormProps {
  editingRecord?: IRegistroTiempo | null;
  onCancelEdit?: () => void;
  isModal?: boolean;
}

export const TimeTrackerForm: React.FC<TimeTrackerFormProps> = ({ editingRecord, onCancelEdit, isModal = false }) => {
  const [showOtrosDetalle, setShowOtrosDetalle] = useState(false);

  const { data: empresas, isLoading: loadingEmpresas } = useFetchClientes();
  const { addRegistro, updateRegistro } = useTimeTrackingStore();
  const queryClient = useQueryClient();

  // ... hooks ...

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<TimeTrackerFormData>({
    resolver: zodResolver(timeTrackerSchema),
    defaultValues: {
      fecha: new Date().toISOString().split('T')[0],
      horas: '0',
      minutos: '0',
    },
  });

  // ... useEffects ...

  React.useEffect(() => {
    if (editingRecord) {
      reset({
        empresaId: editingRecord.empresaId,
        tipoNegocio: editingRecord.tipoNegocio,
        fecha: editingRecord.fecha,
        horas: String(editingRecord.horas),
        minutos: String(editingRecord.minutos),
        actividadRealizada: editingRecord.actividadRealizada,
        actividadOtrosDetalle: editingRecord.actividadOtrosDetalle || '',
      });
    }
  }, [editingRecord, reset]);

  // ... watch logic ...

  const watchActividadRealizada = watch('actividadRealizada');

  React.useEffect(() => {
    setShowOtrosDetalle(watchActividadRealizada === 'otros');
  }, [watchActividadRealizada]);

  const onSubmit = async (data: TimeTrackerFormData) => {
    // ... logic ...
    // ... keep existing implementation but close modal via onCancelEdit if provided ...
    try {
      // ... same construction logic ...
      const registro = {
        empleadoId: '00000000-0000-0000-0000-000000000000',
        empresaId: data.empresaId,
        tipoNegocio: data.tipoNegocio as 'auditoria' | 'consultoria' | 'contabilidad' | 'fiscal' | 'otros',
        fecha: data.fecha,
        horas: parseInt(data.horas),
        minutos: parseInt(data.minutos),
        actividadRealizada: data.actividadRealizada as 'operacion_renta' | 'despejar_observacion_sii' | 'otros',
        actividadOtrosDetalle: data.actividadRealizada === 'otros' ? data.actividadOtrosDetalle : undefined,
        estado: 'completado' as const,
        isFacturable: true,
      };

      if (editingRecord) {
        await updateRegistro(editingRecord.id, registro);
        alert('✓ Registro actualizado exitosamente');
        if (onCancelEdit) onCancelEdit();
      } else {
        await addRegistro(registro);
        // ... alert logic ...
        const totalMinutos = parseInt(data.horas) * 60 + parseInt(data.minutos);
        const empresa = empresas?.find(e => e.id === data.empresaId);
        const tipoLabel = tiposNegocio.find(t => t.value === data.tipoNegocio)?.label;
        const actividadLabel = data.actividadRealizada === 'otros'
          ? data.actividadOtrosDetalle
          : actividadesRealizadas.find(a => a.value === data.actividadRealizada)?.label;

        alert(`✓ Registro guardado exitosamente\n\nEmpresa: ${empresa?.nombre}\nTipo: ${tipoLabel}\nFecha: ${data.fecha}\nDuración: ${data.horas}h ${data.minutos}m\nActividad: ${actividadLabel}`);
      }

      await queryClient.invalidateQueries({ queryKey: ['recent-time-records'] });

      reset({
        empresaId: '',
        tipoNegocio: '',
        fecha: new Date().toISOString().split('T')[0],
        horas: '0',
        minutos: '0',
        actividadRealizada: '',
        actividadOtrosDetalle: '',
      });
      setShowOtrosDetalle(false);
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error al guardar el registro. Por favor intente nuevamente.');
    }
  };

  const containerClasses = isModal
    ? ""
    : "bg-white rounded-xl shadow-card p-6 sm:p-8";

  return (
    <div className={containerClasses}>
      {!isModal && (
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
            <Clock className="w-6 h-6 text-accent-700" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-neutral-900">
              {editingRecord ? 'Editar Registro' : 'Registro de Tiempo'}
            </h2>
            {editingRecord && (
              <p className="text-sm text-neutral-500">Editando registro del {new Date(editingRecord.fecha).toLocaleDateString()}</p>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="empresaId" className="block text-sm font-semibold text-neutral-700 mb-2">
              Seleccionar Empresa *
            </label>
            <select
              id="empresaId"
              {...register('empresaId')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all disabled:bg-neutral-100 disabled:cursor-not-allowed"
              disabled={loadingEmpresas}
            >
              <option value="">Seleccionar empresa...</option>
              {empresas?.map((empresa) => (
                <option key={empresa.id} value={empresa.id}>
                  {empresa.nombre}
                </option>
              ))}
            </select>
            {errors.empresaId && (
              <p className="mt-1 text-sm text-red-600">{errors.empresaId.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="tipoNegocio" className="block text-sm font-semibold text-neutral-700 mb-2">
              Tipo de Negocio *
            </label>
            <select
              id="tipoNegocio"
              {...register('tipoNegocio')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            >
              <option value="">Seleccionar tipo...</option>
              {tiposNegocio.map((tipo) => (
                <option key={tipo.value} value={tipo.value}>
                  {tipo.label}
                </option>
              ))}
            </select>
            {errors.tipoNegocio && (
              <p className="mt-1 text-sm text-red-600">{errors.tipoNegocio.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label htmlFor="fecha" className="block text-sm font-semibold text-neutral-700 mb-2">
              Fecha *
            </label>
            <input
              type="date"
              id="fecha"
              {...register('fecha')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {errors.fecha && (
              <p className="mt-1 text-sm text-red-600">{errors.fecha.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="horas" className="block text-sm font-semibold text-neutral-700 mb-2">
              Horas *
            </label>
            <input
              type="number"
              id="horas"
              min="0"
              max="23"
              {...register('horas')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              placeholder="0"
            />
            {errors.horas && (
              <p className="mt-1 text-sm text-red-600">{errors.horas.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="minutos" className="block text-sm font-semibold text-neutral-700 mb-2">
              Minutos *
            </label>
            <input
              type="number"
              id="minutos"
              min="0"
              max="59"
              {...register('minutos')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              placeholder="0"
            />
            {errors.minutos && (
              <p className="mt-1 text-sm text-red-600">{errors.minutos.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="actividadRealizada" className="block text-sm font-semibold text-neutral-700 mb-2">
            Actividad Realizada *
          </label>
          <select
            id="actividadRealizada"
            {...register('actividadRealizada')}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          >
            <option value="">Seleccionar actividad...</option>
            {actividadesRealizadas.map((actividad) => (
              <option key={actividad.value} value={actividad.value}>
                {actividad.label}
              </option>
            ))}
          </select>
          {errors.actividadRealizada && (
            <p className="mt-1 text-sm text-red-600">{errors.actividadRealizada.message}</p>
          )}
        </div>

        {showOtrosDetalle && (
          <div className="animate-fadeIn">
            <label htmlFor="actividadOtrosDetalle" className="block text-sm font-semibold text-neutral-700 mb-2">
              Especifique la Actividad *
            </label>
            <textarea
              id="actividadOtrosDetalle"
              rows={3}
              {...register('actividadOtrosDetalle')}
              placeholder="Describa la actividad realizada..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
            />
            {errors.actividadOtrosDetalle && (
              <p className="mt-1 text-sm text-red-600">{errors.actividadOtrosDetalle.message}</p>
            )}
          </div>
        )}

        <div className="flex space-x-3">
          {editingRecord && (
            <button
              type="button"
              onClick={() => {
                reset({
                  empresaId: '',
                  tipoNegocio: '',
                  fecha: new Date().toISOString().split('T')[0],
                  horas: '0',
                  minutos: '0',
                  actividadRealizada: '',
                  actividadOtrosDetalle: '',
                });
                if (onCancelEdit) onCancelEdit();
              }}
              className="flex-1 px-6 py-4 rounded-lg font-semibold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="flex-1 flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-accent-600 to-emerald hover:from-accent-700 hover:to-emerald-dark"
          >
            <Save className="w-5 h-5" />
            <span>{editingRecord ? 'Actualizar' : 'Guardar Registro'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
