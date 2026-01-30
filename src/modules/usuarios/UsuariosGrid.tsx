import React, { useState } from 'react';
import { Edit2, UserX, Key, Shield, Users } from 'lucide-react';
import { IEmpleado } from '../../types';

interface UsuariosGridProps {
  usuarios: IEmpleado[];
  isLoading?: boolean;
  onEdit?: (usuario: IEmpleado) => void;
  onDeactivate?: (id: string) => void;
}

export const UsuariosGrid: React.FC<UsuariosGridProps> = ({
  usuarios,
  isLoading,
  onEdit,
  onDeactivate
}) => {
  const [actioningId, setActioningId] = useState<string | null>(null);

  const handleEdit = (usuario: IEmpleado) => {
    if (onEdit) onEdit(usuario);
  };

  const handleDeactivate = (usuarioId: string) => {
    if (onDeactivate) {
      setActioningId(usuarioId);
      onDeactivate(usuarioId);
      setActioningId(null);
    }
  };

  const handleResetPassword = (usuarioId: string) => {
    alert('Funcionalidad de reset password no implementada en esta demo.');
  };

  const getRolBadgeClasses = (rol: string) => {
    switch (rol) {
      case 'admin':
        return 'bg-red-100 text-red-700';
      case 'socio':
        return 'bg-blue-100 text-blue-700';
      case 'empleado':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getEstadoBadgeClasses = (estado: string) => {
    return estado === 'activo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500';
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-card p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
          <p className="text-neutral-600">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
          <Users className="w-5 h-5 text-emerald-700" strokeWidth={2} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-neutral-900">Gestión de Usuarios</h3>
          <p className="text-sm text-neutral-500">
            Administra el personal y sus niveles de acceso (RBAC)
          </p>
        </div>
      </div>

      {usuarios.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-neutral-100 mx-auto mb-4 flex items-center justify-center">
            <Users className="w-8 h-8 text-neutral-400" strokeWidth={2} />
          </div>
          <p className="text-neutral-600 font-medium mb-1">No hay usuarios registrados</p>
          <p className="text-sm text-neutral-500">
            Comienza invitando tu primer usuario usando el botón de arriba
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral-200">
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">
                  Nombre Completo
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-neutral-700">Email</th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Rol
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Horas (30 días)
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Estado
                </th>
                <th className="text-center py-3 px-4 text-sm font-bold text-neutral-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr
                  key={usuario.id}
                  className={`border-b border-neutral-100 hover:bg-neutral-50 transition-colors ${actioningId === usuario.id ? 'opacity-50' : ''
                    }`}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {usuario.nombre
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2)}
                      </div>
                      <p className="text-sm font-semibold text-neutral-900">{usuario.nombre}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm text-neutral-900">{usuario.email}</p>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold uppercase ${getRolBadgeClasses(
                        usuario.rol
                      )}`}
                    >
                      {usuario.rol === 'admin' && <Shield className="w-3 h-3" strokeWidth={2.5} />}
                      <span>{usuario.rol}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="text-sm font-semibold text-neutral-900">
                      {usuario.horasRegistradas30Dias}h
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${getEstadoBadgeClasses(
                        usuario.estado
                      )}`}
                    >
                      {usuario.estado}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleEdit(usuario)}
                        disabled={actioningId === usuario.id}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Editar usuario"
                      >
                        <Edit2 className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => handleDeactivate(usuario.id)}
                        disabled={actioningId === usuario.id}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Desactivar usuario"
                      >
                        <UserX className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => handleResetPassword(usuario.id)}
                        disabled={actioningId === usuario.id}
                        className="p-2 rounded-lg text-orange-600 hover:bg-orange-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Resetear contraseña"
                      >
                        <Key className="w-4 h-4" strokeWidth={2} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {usuarios.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center justify-between text-sm">
          <span className="text-neutral-600">
            Mostrando <span className="font-semibold">{usuarios.length}</span> usuarios
          </span>
          <span className="text-neutral-600">
            Usuarios activos:{' '}
            <span className="font-semibold text-emerald-700">
              {usuarios.filter((u) => u.estado === 'activo').length}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
