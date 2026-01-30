import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Building2, Save } from 'lucide-react';
import { clienteSchema, ClienteFormData } from '../../utils/schemas';
import { useClientesStore } from '../../store/clientesStore';

const tiposNegocio = [
  { value: 'contrato', label: 'Contrato' },
  { value: 'proyecto', label: 'Proyecto' },
  { value: 'propuesta', label: 'Propuesta' },
];

interface ClienteFormProps {
  onSuccess?: () => void;
}

export const ClienteForm: React.FC<ClienteFormProps> = ({ onSuccess }) => {
  const { addCliente } = useClientesStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: {
      holdingGrupo: '',
      valorHoraUF: '',
    },
  });

  const onSubmit = (data: ClienteFormData) => {
    const nuevoCliente = {
      nombre: data.nombre,
      rut: data.rut,
      giro: data.giro,
      holdingGrupo: data.holdingGrupo,
      tipoNegocio: data.tipoNegocio as 'contrato' | 'proyecto' | 'propuesta',
      valorHoraUF: parseFloat(data.valorHoraUF),
    };

    addCliente(nuevoCliente);

    alert(`✓ Cliente agregado exitosamente\n\nEmpresa: ${data.nombre}\nRUT: ${data.rut}\nValor Hora: ${data.valorHoraUF} UF`);

    reset({
      nombre: '',
      rut: '',
      giro: '',
      holdingGrupo: '',
      tipoNegocio: '',
      valorHoraUF: '',
    });

    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-6 sm:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
          <Building2 className="w-6 h-6 text-primary-700" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-900">Nuevo Cliente</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="nombre" className="block text-sm font-semibold text-neutral-700 mb-2">
              Nombre de la Empresa *
            </label>
            <input
              type="text"
              id="nombre"
              {...register('nombre')}
              placeholder="Ej: Empresa S.A."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {errors.nombre && (
              <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="rut" className="block text-sm font-semibold text-neutral-700 mb-2">
              RUT *
            </label>
            <input
              type="text"
              id="rut"
              {...register('rut')}
              placeholder="12.345.678-9"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {errors.rut && (
              <p className="mt-1 text-sm text-red-600">{errors.rut.message}</p>
            )}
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
            placeholder="Ej: Servicios profesionales de consultoría"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          />
          {errors.giro && (
            <p className="mt-1 text-sm text-red-600">{errors.giro.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="holdingGrupo" className="block text-sm font-semibold text-neutral-700 mb-2">
            Holding/Grupo
          </label>
          <input
            type="text"
            id="holdingGrupo"
            {...register('holdingGrupo')}
            placeholder="Ej: Grupo Empresarial XYZ (opcional)"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
          />
          {errors.holdingGrupo && (
            <p className="mt-1 text-sm text-red-600">{errors.holdingGrupo.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

          <div>
            <label htmlFor="valorHoraUF" className="block text-sm font-semibold text-neutral-700 mb-2">
              Valor Hora (UF) *
            </label>
            <input
              type="number"
              step="0.01"
              id="valorHoraUF"
              {...register('valorHoraUF')}
              placeholder="Ej: 2.5"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {errors.valorHoraUF && (
              <p className="mt-1 text-sm text-red-600">{errors.valorHoraUF.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center space-x-3 px-6 py-4 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700"
        >
          <Save className="w-5 h-5" />
          <span>Guardar Cliente</span>
        </button>
      </form>
    </div>
  );
};
