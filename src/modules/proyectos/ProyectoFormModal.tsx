import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save } from 'lucide-react';
import { proyectoSchema, ProyectoFormData } from '../../utils/schemas';
import { useProyectoMutations } from '../../hooks/api/useProyectos';
import { useFetchClientes } from '../../hooks/api/useClientes';
import { IProyecto } from '../../types';

interface ProyectoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  proyectoToEdit?: IProyecto | null;
}

export const ProyectoFormModal: React.FC<ProyectoFormModalProps> = ({
  isOpen,
  onClose,
  proyectoToEdit
}) => {
  const { createProyecto, updateProyecto } = useProyectoMutations();
  const { data: clientes } = useFetchClientes();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProyectoFormData>({
    resolver: zodResolver(proyectoSchema),
    defaultValues: {
      nombre: '',
      descripcion: '',
      clienteId: '',
      tipo: '',
      fechaInicio: new Date().toISOString().split('T')[0],
      presupuestoHoras: '',
      responsableId: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (proyectoToEdit) {
        reset({
          nombre: proyectoToEdit.nombre,
          descripcion: proyectoToEdit.descripcion || '',
          clienteId: proyectoToEdit.clienteId,
          tipo: proyectoToEdit.tipo,
          fechaInicio: proyectoToEdit.fechaInicio,
          presupuestoHoras: String(proyectoToEdit.presupuestoHoras),
          responsableId: proyectoToEdit.responsableId,
        });
      } else {
        reset({
          nombre: '',
          descripcion: '',
          clienteId: '',
          tipo: '',
          fechaInicio: new Date().toISOString().split('T')[0],
          presupuestoHoras: '',
          responsableId: '',
        });
      }
    }
  }, [isOpen, proyectoToEdit, reset]);

  const onSubmit = async (data: ProyectoFormData) => {
    try {
      const formattedData = {
        ...data,
        presupuestoHoras: Number(data.presupuestoHoras),
        tipo: data.tipo as any // Casting strictly if needed, or allow flexible string
      };

      if (proyectoToEdit) {
        await updateProyecto.mutateAsync({
          id: proyectoToEdit.id,
          ...formattedData,
        });
        alert('Proyecto actualizado exitosamente');
      } else {
        await createProyecto.mutateAsync(formattedData);
        alert('Proyecto creado exitosamente');
      }
      onClose();
    } catch (error) {
      console.error('Error saving proyecto:', error);
      alert('Error al guardar el proyecto');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-xl shadow-card-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between rounded-t-xl z-10">
          <h2 className="text-xl font-bold text-neutral-900">
            {proyectoToEdit ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div>
            <label htmlFor="nombre" className="block text-sm font-semibold text-neutral-700 mb-2">
              Nombre del Proyecto *
            </label>
            <input
              type="text"
              id="nombre"
              {...register('nombre')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              placeholder="Ej: Auditoría Anual 2024"
            />
            {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>}
          </div>

          <div>
            <label
              htmlFor="descripcion"
              className="block text-sm font-semibold text-neutral-700 mb-2"
            >
              Descripción
            </label>
            <textarea
              id="descripcion"
              rows={3}
              {...register('descripcion')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
              placeholder="Breve descripción del proyecto..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="clienteId"
                className="block text-sm font-semibold text-neutral-700 mb-2"
              >
                Cliente *
              </label>
              <select
                id="clienteId"
                {...register('clienteId')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              >
                <option value="">Seleccionar cliente...</option>
                {clientes?.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nombre}
                  </option>
                ))}
              </select>
              {errors.clienteId && <p className="mt-1 text-sm text-red-600">{errors.clienteId.message}</p>}
            </div>

            <div>
              <label htmlFor="tipo" className="block text-sm font-semibold text-neutral-700 mb-2">
                Tipo de Proyecto *
              </label>
              <select
                id="tipo"
                {...register('tipo')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              >
                <option value="">Seleccionar tipo...</option>
                <option value="auditoria">Auditoría</option>
                <option value="consultoria">Consultoría</option>
                <option value="contabilidad">Contabilidad</option>
                <option value="fiscal">Fiscal</option>
              </select>
              {errors.tipo && <p className="mt-1 text-sm text-red-600">{errors.tipo.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="fechaInicio"
                className="block text-sm font-semibold text-neutral-700 mb-2"
              >
                Fecha de Inicio *
              </label>
              <input
                type="date"
                id="fechaInicio"
                {...register('fechaInicio')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
              {errors.fechaInicio && <p className="mt-1 text-sm text-red-600">{errors.fechaInicio.message}</p>}
            </div>

            <div>
              <label
                htmlFor="presupuestoHoras"
                className="block text-sm font-semibold text-neutral-700 mb-2"
              >
                Presupuesto de Horas *
              </label>
              <input
                type="number"
                id="presupuestoHoras"
                min="0"
                step="0.5"
                {...register('presupuestoHoras')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="Ej: 120"
              />
              {errors.presupuestoHoras && <p className="mt-1 text-sm text-red-600">{errors.presupuestoHoras.message}</p>}
            </div>
          </div>

          <div>
            <label
              htmlFor="responsableId"
              className="block text-sm font-semibold text-neutral-700 mb-2"
            >
              Responsable *
            </label>
            <select
              id="responsableId"
              {...register('responsableId')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            >
              <option value="">Seleccionar responsable...</option>
              <option value="00000000-0000-0000-0000-000000000000">Administrador General</option>
              <option value="emp-1">Ana García (Demo)</option>
              <option value="emp-2">Carlos Martínez (Demo)</option>
            </select>
            {errors.responsableId && <p className="mt-1 text-sm text-red-600">{errors.responsableId.message}</p>}
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-3 rounded-lg font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              <span>{proyectoToEdit ? 'Actualizar Proyecto' : 'Crear Proyecto'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
