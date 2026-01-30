import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { IProyecto } from '../../types';

const fetchProyectos = async (): Promise<IProyecto[]> => {
  const { data, error } = await supabase
    .from('proyectos')
    .select(`
      *,
      clientes (
        nombre
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data.map((p: any) => ({
    id: p.id,
    clienteId: p.cliente_id,
    clienteNombre: p.clientes?.nombre,
    nombre: p.nombre,
    descripcion: p.descripcion,
    tipo: p.tipo,
    estado: p.estado,
    fechaInicio: p.fecha_inicio,
    fechaFin: p.fecha_fin,
    presupuestoHoras: p.presupuesto_horas,
    horasConsumidas: p.horas_consumidas,
    responsableId: p.responsable_id,
  }));
};

export const useFetchProyectos = () => {
  return useQuery({
    queryKey: ['proyectos'],
    queryFn: fetchProyectos,
    staleTime: 5 * 60 * 1000,
  });
};

export const useProyectoMutations = () => {
  const queryClient = useQueryClient();

  const createProyecto = useMutation({
    mutationFn: async (newProyecto: Partial<IProyecto>) => {
      const { data, error } = await supabase
        .from('proyectos')
        .insert([{
          cliente_id: newProyecto.clienteId,
          nombre: newProyecto.nombre,
          descripcion: newProyecto.descripcion,
          tipo: newProyecto.tipo,
          fecha_inicio: newProyecto.fechaInicio,
          presupuesto_horas: newProyecto.presupuestoHoras,
          responsable_id: newProyecto.responsableId,
          estado: 'activo',
          horas_consumidas: 0
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['proyectos'] });
    },
  });

  const updateProyecto = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<IProyecto> & { id: string }) => {
      const dbUpdates: any = {};
      if (updates.clienteId) dbUpdates.cliente_id = updates.clienteId;
      if (updates.nombre) dbUpdates.nombre = updates.nombre;
      if (updates.descripcion) dbUpdates.descripcion = updates.descripcion;
      if (updates.tipo) dbUpdates.tipo = updates.tipo;
      if (updates.fechaInicio) dbUpdates.fecha_inicio = updates.fechaInicio;
      if (updates.presupuestoHoras) dbUpdates.presupuesto_horas = updates.presupuestoHoras;
      if (updates.responsableId) dbUpdates.responsable_id = updates.responsableId;
      // Not updating estado here typically, but could be added

      const { data, error } = await supabase
        .from('proyectos')
        .update(dbUpdates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['proyectos'] });
    },
  });

  const closeProyecto = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('proyectos')
        .update({ estado: 'cerrado' })
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['proyectos'] });
    },
  });

  return {
    createProyecto,
    updateProyecto,
    closeProyecto,
  };
};
