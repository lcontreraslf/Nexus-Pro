import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { IRegistroTiempo } from '../types';

interface TimeTrackingState {
  registros: IRegistroTiempo[];
  isLoading: boolean;
  addRegistro: (registro: Omit<IRegistroTiempo, 'id' | 'created_at'>) => Promise<void>;
  updateRegistro: (id: string, registro: Partial<Omit<IRegistroTiempo, 'id' | 'created_at'>>) => Promise<void>;
  deleteRegistro: (id: string) => Promise<void>;
  fetchRegistros: () => Promise<void>;
}

export const useTimeTrackingStore = create<TimeTrackingState>((set, get) => ({
  registros: [],
  isLoading: false,

  fetchRegistros: async () => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from('registros_tiempo')
        .select(`
          *,
          clientes (
            nombre
          )
        `)
        .order('fecha', { ascending: false });

      if (error) throw error;

      // Transform data to match IRegistroTiempo interface if needed
      // For now assuming direct mapping plus client name mapping
      const mappedData = data.map(item => ({
        ...item,
        clienteNombre: item.clientes?.nombre,
      }));

      set({ registros: mappedData as any });
    } catch (error) {
      console.error('Error fetching registros:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  addRegistro: async (registro) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase
        .from('registros_tiempo')
        .insert([
          {
            empleado_id: registro.empleadoId,
            cliente_id: registro.empresaId,
            tipo_negocio: registro.tipoNegocio,
            fecha: registro.fecha,
            horas: registro.horas,
            minutos: registro.minutos,
            actividad_realizada: registro.actividadRealizada,
            actividad_otros_detalle: registro.actividadOtrosDetalle,
            estado: registro.estado
          }
        ])
        .select()
        .single();

      if (error) throw error;

      // Optimistic update or refetch
      const currentRegistros = get().registros;
      set({ registros: [data as any, ...currentRegistros] });

    } catch (error) {
      console.error('Error adding registro:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  updateRegistro: async (id, registro) => {
    set({ isLoading: true });
    try {
      const dbRecord: any = {};
      if (registro.empleadoId) dbRecord.empleado_id = registro.empleadoId;
      if (registro.empresaId) dbRecord.cliente_id = registro.empresaId;
      if (registro.tipoNegocio) dbRecord.tipo_negocio = registro.tipoNegocio;
      if (registro.fecha) dbRecord.fecha = registro.fecha;
      if (registro.horas !== undefined) dbRecord.horas = registro.horas;
      if (registro.minutos !== undefined) dbRecord.minutos = registro.minutos;
      if (registro.actividadRealizada) dbRecord.actividad_realizada = registro.actividadRealizada;
      if (registro.actividadOtrosDetalle !== undefined) dbRecord.actividad_otros_detalle = registro.actividadOtrosDetalle;
      if (registro.estado) dbRecord.estado = registro.estado;

      const { error } = await supabase
        .from('registros_tiempo')
        .update(dbRecord)
        .eq('id', id);

      if (error) throw error;

      // Update local state is tricky because we might need to refetch to get joined data
      // For now, let's just assume simple update or let the component refetch
      // We will update the store optimisticly though
      const currentRegistros = get().registros.map(reg =>
        reg.id === id ? { ...reg, ...registro } : reg
      );
      set({ registros: currentRegistros });

    } catch (error) {
      console.error('Error updating registro:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteRegistro: async (id) => {
    set({ isLoading: true });
    try {
      const { error } = await supabase
        .from('registros_tiempo')
        .delete()
        .eq('id', id);

      if (error) throw error;

      const currentRegistros = get().registros.filter(reg => reg.id !== id);
      set({ registros: currentRegistros });

    } catch (error) {
      console.error('Error deleting registro:', error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
}));
