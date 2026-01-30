import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { ICliente } from '../../types';

// Fetch function
const fetchClientes = async (): Promise<ICliente[]> => {
  const { data, error } = await supabase
    .from('clientes')
    .select('*')
    .neq('estado', 'eliminado') // Assuming we might want soft delete later, or just show all active
    .order('nombre');

  if (error) {
    throw new Error(error.message);
  }

  // Map Supabase data to ICliente interface
  const mappedData: ICliente[] = (data || []).map((dbClient: any) => ({
    id: dbClient.id,
    nombre: dbClient.nombre,
    rut: dbClient.rut || '',
    giro: dbClient.giro || '',
    holdingGrupo: '',
    tipoNegocio: dbClient.tipo_negocio,
    valorHoraUF: 0,
    activo: dbClient.activo,
    fechaCreacion: dbClient.created_at,
    contactoPrincipal: dbClient.contacto_principal || '',
    email: dbClient.email || '',
    telefono: dbClient.telefono || '',
    estado: dbClient.estado || (dbClient.activo ? 'activo' : 'suspendido'),
    proyectosActivos: 0,
  }));

  return mappedData;
};

// Hook for fetching
export const useFetchClientes = () => {
  return useQuery({
    queryKey: ['clientes'],
    queryFn: fetchClientes,
    staleTime: 5 * 60 * 1000,
  });
};

// Hooks for Mutations
export const useClienteMutations = () => {
  const queryClient = useQueryClient();

  const createCliente = useMutation({
    mutationFn: async (newCliente: Partial<ICliente>) => {
      const { data, error } = await supabase
        .from('clientes')
        .insert([{
          nombre: newCliente.nombre,
          rut: newCliente.rut,
          giro: newCliente.giro,
          tipo_negocio: newCliente.tipoNegocio,
          contacto_principal: newCliente.contactoPrincipal,
          email: newCliente.email,
          telefono: newCliente.telefono,
          estado: 'activo',
          activo: true
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
    },
  });

  const updateCliente = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<ICliente> & { id: string }) => {
      const dbUpdates: any = {};
      if (updates.nombre) dbUpdates.nombre = updates.nombre;
      if (updates.rut) dbUpdates.rut = updates.rut;
      if (updates.giro) dbUpdates.giro = updates.giro;
      if (updates.tipoNegocio) dbUpdates.tipo_negocio = updates.tipoNegocio;
      if (updates.contactoPrincipal) dbUpdates.contacto_principal = updates.contactoPrincipal;
      if (updates.email) dbUpdates.email = updates.email;
      if (updates.telefono) dbUpdates.telefono = updates.telefono;
      if (updates.estado) dbUpdates.estado = updates.estado;

      const { data, error } = await supabase
        .from('clientes')
        .update(dbUpdates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
    },
  });

  const deleteCliente = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('clientes')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
    },
  });

  return {
    createCliente,
    updateCliente,
    deleteCliente,
  };
};
