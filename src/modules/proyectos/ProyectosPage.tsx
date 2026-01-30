import React, { useState } from 'react';
import { ProyectosToolbar } from './ProyectosToolbar';
import { ProyectosActivosGrid } from './ProyectosActivosGrid';
import { ProyectosCerradosGrid } from './ProyectosCerradosGrid';
import { ProyectoFormModal } from './ProyectoFormModal';
import { IProyecto } from '../../types';
import { useProyectoMutations, useFetchProyectos } from '../../hooks/api/useProyectos';

export const ProyectosPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProyecto, setSelectedProyecto] = useState<IProyecto | null>(null);
  const { data: proyectos, isLoading } = useFetchProyectos();
  const { closeProyecto } = useProyectoMutations();

  const handleEdit = (proyecto: IProyecto) => {
    setSelectedProyecto(proyecto);
    setIsModalOpen(true);
  };

  const handleCloseProyecto = async (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas cerrar este proyecto? Pasará a la lista de cerrados.')) {
      try {
        await closeProyecto.mutateAsync(id);
      } catch (error) {
        console.error('Error closing proyecto:', error);
        alert('Error al cerrar el proyecto');
      }
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedProyecto(null);
  };

  const proyectosFiltrados =
    proyectos?.filter(
      (proyecto) =>
        proyecto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proyecto.clienteNombre?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const proyectosActivos = proyectosFiltrados.filter((p) => p.estado === 'activo');
  const proyectosCerrados = proyectosFiltrados.filter((p) => p.estado === 'cerrado');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Gestión de Proyectos</h1>
        <p className="text-base text-neutral-600">
          Organiza y da seguimiento a todos tus proyectos, activos y cerrados
        </p>
      </div>

      <ProyectosToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddProject={() => {
          setSelectedProyecto(null);
          setIsModalOpen(true);
        }}
      />

      <ProyectosActivosGrid
        proyectos={proyectosActivos}
        isLoading={isLoading}
        onEdit={handleEdit}
        onClose={handleCloseProyecto}
      />

      <ProyectosCerradosGrid
        proyectos={proyectosCerrados}
        isLoading={isLoading}
      // We might want to edit closed projects too, but let's stick to active for now or pass onEdit if desired.
      // Usually you can view closed ones. I'll leave as is unless I see the Grid needs props.
      />

      <ProyectoFormModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        proyectoToEdit={selectedProyecto}
      />
    </div>
  );
};
