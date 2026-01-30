import { create } from 'zustand';
import { ICliente } from '../types';

interface ClientesState {
  clientes: ICliente[];
  addCliente: (cliente: Omit<ICliente, 'id' | 'fechaCreacion' | 'activo'>) => void;
  updateCliente: (id: string, cliente: Partial<ICliente>) => void;
  deleteCliente: (id: string) => void;
  getClienteById: (id: string) => ICliente | undefined;
}

export const useClientesStore = create<ClientesState>((set, get) => ({
  clientes: [],

  addCliente: (cliente) =>
    set((state) => ({
      clientes: [
        ...state.clientes,
        {
          ...cliente,
          id: `cli-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          activo: true,
          fechaCreacion: new Date().toISOString().split('T')[0],
        },
      ],
    })),

  updateCliente: (id, clienteUpdate) =>
    set((state) => ({
      clientes: state.clientes.map((c) =>
        c.id === id ? { ...c, ...clienteUpdate } : c
      ),
    })),

  deleteCliente: (id) =>
    set((state) => ({
      clientes: state.clientes.filter((c) => c.id !== id),
    })),

  getClienteById: (id) => {
    return get().clientes.find((c) => c.id === id);
  },
}));
