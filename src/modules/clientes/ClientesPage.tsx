import React, { useState } from 'react';
import { ClientesToolbar } from './ClientesToolbar';
import { ClientesGrid } from './ClientesGrid';
import { ClienteFormModal } from './ClienteFormModal';
import { useFetchClientes, useClienteMutations } from '../../hooks/api/useClientes';
import { ICliente } from '../../types';

export const ClientesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<ICliente | null>(null);
  const { data: clientes, isLoading } = useFetchClientes();
  const { deleteCliente } = useClienteMutations();

  const handleEdit = (cliente: ICliente) => {
    setSelectedCliente(cliente);
    setIsModalOpen(true);
  };

  const handleDelete = async (clienteId: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
      try {
        await deleteCliente.mutateAsync(clienteId);
      } catch (error) {
        console.error('Error deleting cliente:', error);
        alert('Error al eliminar cliente');
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCliente(null);
  };

  const clientesFiltrados =
    clientes?.filter(
      (cliente) =>
        cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cliente.rut.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Gestión de Clientes</h1>
        <p className="text-base text-neutral-600">
          Administra tu cartera de clientes y sus datos corporativos
        </p>
      </div>

      <ClientesToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAddClient={() => {
          setSelectedCliente(null);
          setIsModalOpen(true);
        }}
      />

      <ClientesGrid
        clientes={clientesFiltrados}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ClienteFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        clienteToEdit={selectedCliente}
      />
    </div>
  );
};
