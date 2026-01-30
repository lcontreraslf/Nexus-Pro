import React, { useState } from 'react';
import { Eye, Edit2, Trash2, Building2 } from 'lucide-react';
import { ICliente } from '../../types';

interface ClientesGridProps {
  clientes: ICliente[];
  isLoading?: boolean;
  onEdit?: (cliente: ICliente) => void;
  onDelete?: (clienteId: string) => void;
}

export const ClientesGrid: React.FC<ClientesGridProps> = ({ clientes, isLoading, onEdit, onDelete }) => {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleEdit = (cliente: ICliente) => {
    if (onEdit) onEdit(cliente);
  };

  const handleDelete = (clienteId: string) => {
    if (onDelete) {
      setDeletingId(clienteId);
      onDelete(clienteId);
      // Reset deletingId isn't really needed if the component re-renders or if it's handled by parent,
      // but for simple UI feedback we might want to keep it or remove it.
      // Actually onDelete in parent is async, but we don't await here.
      // Let's just pass it through.
      setDeletingId(null);
    }
  };

  const handleViewDetails = (clienteId: string) => {
    console.log('Ver detalles:', clienteId);
  };

  const getEstadoBadgeClasses = (estado: string) => {
    switch (estado) {
      case 'activo':
        return 'bg-green-100 text-green-700';
      case 'suspendido':
        return 'bg-red-100 text-red-700';
      case 'potencial':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-card p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-neutral-600">Cargando clientes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
          <Building2 className="w-5 h-5 text-emerald-700" strokeWidth={2} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-neutral-900">Listado de Clientes</h3>
          <p className="text-sm text-neutral-500">Gestiona tu cartera completa de clientes</p>
        </div>
      </div>

      {clientes.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto mb-4 flex items-center justify-center">
            <Building2 className="w-8 h-8 text-neutral-400" strokeWidth={2} />
          </div>
          <p className="text-neutral-600 font-medium mb-1">No hay clientes registrados</p>
          <p className="text-sm text-neutral-500">
            Comienza agregando tu primer cliente usando el botón de arriba
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Nombre/Razón Social
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Tipo de Negocio
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Contacto Principal
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Email/Teléfono
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">Estado</th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Proyectos Activos
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr
                  key={cliente.id}
                  className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors ${deletingId === cliente.id ? 'opacity-50' : ''
                    }`}
                >
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">{cliente.nombre}</p>
                      <p className="text-xs text-neutral-500">{cliente.rut}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm text-neutral-900 capitalize">{cliente.giro}</p>
                      <span
                        className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium ${cliente.tipoNegocio === 'contrato'
                          ? 'bg-emerald-100 text-emerald-700'
                          : cliente.tipoNegocio === 'proyecto'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                          }`}
                      >
                        {cliente.tipoNegocio.charAt(0).toUpperCase() + cliente.tipoNegocio.slice(1)}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-neutral-900 font-medium">
                      {cliente.contactoPrincipal}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-xs">
                      <p className="text-neutral-900 mb-1">{cliente.email}</p>
                      <p className="text-neutral-500">{cliente.telefono}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${getEstadoBadgeClasses(
                        cliente.estado
                      )}`}
                    >
                      {cliente.estado}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                      {cliente.proyectosActivos}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleViewDetails(cliente.id)}
                        disabled={deletingId === cliente.id}
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => handleEdit(cliente)}
                        disabled={deletingId === cliente.id}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Editar cliente"
                      >
                        <Edit2 className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => handleDelete(cliente.id)}
                        disabled={deletingId === cliente.id}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Eliminar cliente"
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

      {clientes.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            Mostrando <span className="font-semibold">{clientes.length}</span> clientes
          </span>
          <span className="text-neutral-600">
            Clientes activos:{' '}
            <span className="font-semibold text-emerald-700">
              {clientes.filter((c) => c.estado === 'activo').length}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
