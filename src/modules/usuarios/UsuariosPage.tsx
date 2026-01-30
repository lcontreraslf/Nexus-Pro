import React, { useState } from 'react';
import { UsuariosToolbar } from './UsuariosToolbar';
import { UsuariosGrid } from './UsuariosGrid';
import { UsuarioFormModal } from './UsuarioFormModal';
import { useFetchUsuarios, useUsuarioMutations } from '../../hooks/api/useUsuarios';
import { IEmpleado } from '../../types';

export const UsuariosPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUsuario, setSelectedUsuario] = useState<IEmpleado | null>(null);
  const { data: usuarios, isLoading } = useFetchUsuarios();
  const { updateUsuario } = useUsuarioMutations();

  const handleEdit = (usuario: IEmpleado) => {
    setSelectedUsuario(usuario);
    setIsModalOpen(true);
  };

  const handleDeactivate = async (usuarioId: string) => {
    if (window.confirm('¿Estás seguro de que deseas desactivar a este usuario?')) {
      try {
        await updateUsuario.mutateAsync({ id: usuarioId, estado: 'inactivo' });
      } catch (error) {
        alert('Error al desactivar usuario');
      }
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUsuario(null); // Reset selection on close
  };

  const usuariosFiltrados =
    usuarios?.filter(
      (usuario) =>
        usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        usuario.email.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Gestión de Usuarios</h1>
        <p className="text-base text-neutral-600">
          Administra el personal de la firma y sus niveles de acceso (RBAC)
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold">
            !
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-900 mb-1">
              Módulo de Acceso Restringido
            </p>
            <p className="text-xs text-amber-800">
              Este módulo está disponible únicamente para usuarios con rol de <strong>Admin</strong>
              . La gestión de usuarios y permisos es crítica para la seguridad del sistema.
            </p>
          </div>
        </div>
      </div>

      <UsuariosToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onInviteUser={() => {
          setSelectedUsuario(null);
          setIsModalOpen(true);
        }}
      />

      <UsuariosGrid
        usuarios={usuariosFiltrados}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDeactivate={handleDeactivate}
      />

      <UsuarioFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        usuarioToEdit={selectedUsuario}
      />
    </div>
  );
};
