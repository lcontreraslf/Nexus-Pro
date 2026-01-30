import React from 'react';
import { useForm } from 'react-hook-form';
import { Filter, Search } from 'lucide-react';
import { useFetchUsuarios } from '../../hooks/api/useUsuarios';
import { useFetchClientes } from '../../hooks/api/useClientes';

interface ReportFilterFormData {
  fechaInicio: string;
  fechaFin: string;
  empleadoIds: string[];
  clienteIds: string[];
}

interface ReportFiltersProps {
  onFilterChange: (filtros: ReportFilterFormData) => void;
}

export const ReportFilters: React.FC<ReportFiltersProps> = ({ onFilterChange }) => {
  const { data: empleados } = useFetchUsuarios();
  const { data: clientes } = useFetchClientes();

  const { register, handleSubmit, watch } = useForm<ReportFilterFormData>({
    defaultValues: {
      fechaInicio: new Date(new Date().setMonth(new Date().getMonth() - 1))
        .toISOString()
        .split('T')[0],
      fechaFin: new Date().toISOString().split('T')[0],
      empleadoIds: [],
      clienteIds: [],
    },
  });

  const onSubmit = (data: ReportFilterFormData) => {
    onFilterChange(data);
  };

  return (
    <div className="bg-white rounded-xl shadow-card p-6 mb-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
          <Filter className="w-5 h-5 text-emerald-700" strokeWidth={2} />
        </div>
        <h2 className="text-xl font-bold text-neutral-900">Filtros de Reporte</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fechaInicio" className="block text-sm font-semibold text-neutral-700 mb-2">
              Fecha Inicio
            </label>
            <input
              type="date"
              id="fechaInicio"
              {...register('fechaInicio')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          <div>
            <label htmlFor="fechaFin" className="block text-sm font-semibold text-neutral-700 mb-2">
              Fecha Fin
            </label>
            <input
              type="date"
              id="fechaFin"
              {...register('fechaFin')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="empleadoIds" className="block text-sm font-semibold text-neutral-700 mb-2">
              Empleados
            </label>
            <select
              id="empleadoIds"
              multiple
              {...register('empleadoIds')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            >
              {empleados?.map((empleado) => (
                <option key={empleado.id} value={empleado.id}>
                  {empleado.nombre}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-neutral-500">Mantén Ctrl/Cmd para seleccionar múltiples</p>
          </div>

          <div>
            <label htmlFor="clienteIds" className="block text-sm font-semibold text-neutral-700 mb-2">
              Clientes
            </label>
            <select
              id="clienteIds"
              multiple
              {...register('clienteIds')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            >
              {clientes?.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-neutral-500">Mantén Ctrl/Cmd para seleccionar múltiples</p>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
          >
            <Search className="w-5 h-5" strokeWidth={2} />
            <span>Aplicar Filtros</span>
          </button>
        </div>
      </form>
    </div>
  );
};
