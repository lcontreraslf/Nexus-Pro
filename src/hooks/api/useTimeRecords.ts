import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { IRegistroTiempo } from '../../types';

interface TimeRecordWithDetails extends IRegistroTiempo {
  clienteNombre: string;
  proyectoNombre: string;
}

export const useFetchRecentTimeRecords = (limit: number = 10) => {
  return useQuery({
    queryKey: ['recent-time-records', limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('registros_tiempo')
        .select(`
          *,
          clientes (
            nombre
          )
        `)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        throw new Error(error.message);
      }

      // Transform result to match UI expectation
      return data.map((record: any) => ({
        id: record.id,
        empleadoId: record.empleado_id, // Map snake_case to camelCase
        empresaId: record.cliente_id,
        fecha: record.fecha,
        horas: record.horas,
        minutos: record.minutos,
        tipoNegocio: record.tipo_negocio,
        actividadRealizada: record.actividad_realizada,
        actividadOtrosDetalle: record.actividad_otros_detalle,
        estado: record.estado,
        clienteNombre: record.clientes?.nombre || 'Desconocido',
        proyectoNombre: 'N/A', // We don't have projects table yet
      })) as TimeRecordWithDetails[];
    },
    staleTime: 1 * 60 * 1000, // 1 minute stale time
  });
};
