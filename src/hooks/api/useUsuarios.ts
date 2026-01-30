import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { IEmpleado } from '../../types';

const fetchUsuarios = async (): Promise<IEmpleado[]> => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .order('nombre');

  if (error) {
    throw new Error(error.message);
  }

  return data.map((u: any) => ({
    id: u.id,
    nombre: u.nombre,
    email: u.email,
    rol: u.rol,
    avatar: u.avatar,
    horasRegistradas30Dias: 0, // Placeholder calculation functionality
    estado: u.estado,
    fechaRegistro: u.fecha_registro,
  }));
};

export const useFetchUsuarios = () => {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: fetchUsuarios,
    staleTime: 5 * 60 * 1000,
  });
};

export const useUsuarioMutations = () => {
  const queryClient = useQueryClient();

  const createUsuario = useMutation({
    mutationFn: async (newUsuario: Partial<IEmpleado>) => {
      const { data, error } = await supabase
        .from('usuarios')
        .insert([{
          nombre: newUsuario.nombre,
          email: newUsuario.email,
          rol: newUsuario.rol,
          estado: 'activo',
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
    },
  });

  const updateUsuario = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<IEmpleado> & { id: string }) => {
      const dbUpdates: any = {};
      if (updates.nombre) dbUpdates.nombre = updates.nombre;
      if (updates.email) dbUpdates.email = updates.email;
      if (updates.rol) dbUpdates.rol = updates.rol;
      if (updates.estado) dbUpdates.estado = updates.estado;

      const { data, error } = await supabase
        .from('usuarios')
        .update(dbUpdates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
    },
  });

  // Optional: Deactivate instead of delete, or real delete if requested "CRUD"
  // User asked for "same behavior" which for projects was close.
  // For users, usually deactivate. Use "estado" -> "inactivo".

  return {
    createUsuario,
    updateUsuario,
  };
};
