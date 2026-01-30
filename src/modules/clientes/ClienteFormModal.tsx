import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save } from 'lucide-react';
import { clienteSchema, ClienteFormData } from '../../utils/schemas';
import { useClienteMutations } from '../../hooks/api/useClientes';
import { ICliente } from '../../types';

interface ClienteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  clienteToEdit?: ICliente | null;
}

export const ClienteFormModal: React.FC<ClienteFormModalProps> = ({
  isOpen,
  onClose,
  clienteToEdit
}) => {
  const { createCliente, updateCliente } = useClienteMutations();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: {
      nombre: '',
      rut: '',
      giro: '',
      contactoPrincipal: '',
      email: '',
      telefono: '',
      tipoNegocio: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (clienteToEdit) {
        reset({
          nombre: clienteToEdit.nombre,
          rut: clienteToEdit.rut,
          giro: clienteToEdit.giro,
          contactoPrincipal: clienteToEdit.contactoPrincipal,
          email: clienteToEdit.email,
          telefono: clienteToEdit.telefono,
          tipoNegocio: clienteToEdit.tipoNegocio,
          holdingGrupo: clienteToEdit.holdingGrupo || '',
          valorHoraUF: clienteToEdit.valorHoraUF ? String(clienteToEdit.valorHoraUF) : '',
        });
      } else {
        reset({
          nombre: '',
          rut: '',
          giro: '',
          contactoPrincipal: '',
          email: '',
          telefono: '',
          tipoNegocio: '',
        });
      }
    }
  }, [isOpen, clienteToEdit, reset]);

  const onSubmit = async (data: ClienteFormData) => {
    try {
      if (clienteToEdit) {
        await updateCliente.mutateAsync({
          id: clienteToEdit.id,
          ...data,
          tipoNegocio: data.tipoNegocio as 'contrato' | 'proyecto' | 'propuesta',
          valorHoraUF: data.valorHoraUF ? parseFloat(data.valorHoraUF) : 0,
        });
        alert('Cliente actualizado exitosamente');
      } else {
        await createCliente.mutateAsync({
          ...data,
          tipoNegocio: data.tipoNegocio as 'contrato' | 'proyecto' | 'propuesta',
          valorHoraUF: data.valorHoraUF ? parseFloat(data.valorHoraUF) : 0,
        });
        alert('Cliente creado exitosamente');
      }
      onClose();
    } catch (error) {
      console.error('Error saving cliente:', error);
      alert('Error al guardar el cliente');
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
            {clienteToEdit ? 'Editar Cliente' : 'Agregar Nuevo Cliente'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="nombre" className="block text-sm font-semibold text-neutral-700 mb-2">
                Nombre/Razón Social *
              </label>
              <input
                type="text"
                id="nombre"
                {...register('nombre')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="Ej: TechCorp Solutions SpA"
              />
              {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>}
            </div>

            <div>
              <label htmlFor="rut" className="block text-sm font-semibold text-neutral-700 mb-2">
                RUT *
              </label>
              <input
                type="text"
                id="rut"
                {...register('rut')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="Ej: 76.123.456-7"
              />
              {errors.rut && <p className="mt-1 text-sm text-red-600">{errors.rut.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="giro" className="block text-sm font-semibold text-neutral-700 mb-2">
              Giro *
            </label>
            <input
              type="text"
              id="giro"
              {...register('giro')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              placeholder="Ej: Servicios de Tecnología"
            />
            {errors.giro && <p className="mt-1 text-sm text-red-600">{errors.giro.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contactoPrincipal" className="block text-sm font-semibold text-neutral-700 mb-2">
                Contacto Principal *
              </label>
              <input
                type="text"
                id="contactoPrincipal"
                {...register('contactoPrincipal')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="Ej: Roberto Sánchez"
              />
              {errors.contactoPrincipal && <p className="mt-1 text-sm text-red-600">{errors.contactoPrincipal.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="contacto@empresa.cl"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="telefono" className="block text-sm font-semibold text-neutral-700 mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                id="telefono"
                {...register('telefono')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="+56 2 2345 6789"
              />
              {errors.telefono && <p className="mt-1 text-sm text-red-600">{errors.telefono.message}</p>}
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
                <option value="">Seleccionar...</option>
                <option value="contrato">Contrato</option>
                <option value="proyecto">Proyecto</option>
                <option value="propuesta">Propuesta</option>
              </select>
              {errors.tipoNegocio && <p className="mt-1 text-sm text-red-600">{errors.tipoNegocio.message}</p>}
            </div>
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
              <span>{clienteToEdit ? 'Actualizar Cliente' : 'Guardar Cliente'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
