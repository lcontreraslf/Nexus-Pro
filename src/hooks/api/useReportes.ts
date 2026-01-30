import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { IReporteResumen, IReporteDetalle, IReporteFiltros } from '../../types';

// Helper to fetch data
const fetchReportData = async (filtros?: Partial<IReporteFiltros>) => {
  let query = supabase
    .from('registros_tiempo')
    .select(`
      *,
      usuarios ( nombre ),
      clientes ( nombre )
    `);

  if (filtros?.fechaInicio) {
    query = query.gte('fecha', filtros.fechaInicio);
  }
  if (filtros?.fechaFin) {
    query = query.lte('fecha', filtros.fechaFin);
  }
  if (filtros?.empleadoIds && filtros.empleadoIds.length > 0) {
    query = query.in('empleado_id', filtros.empleadoIds);
  }
  if (filtros?.clienteIds && filtros.clienteIds.length > 0) {
    query = query.in('cliente_id', filtros.clienteIds);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching report data:', error);
    throw new Error(error.message);
  }

  return data;
};

export const useFetchReporteDetalle = (filtros?: Partial<IReporteFiltros>) => {
  return useQuery({
    queryKey: ['reporte-detalle', filtros],
    queryFn: async (): Promise<IReporteDetalle[]> => {
      const data = await fetchReportData(filtros);

      return data.map((record: any) => ({
        id: record.id,
        fecha: record.fecha,
        empleadoNombre: record.usuarios?.nombre || 'Desconocido',
        clienteNombre: record.clientes?.nombre || 'Desconocido',
        tarea: record.actividad_realizada === 'otros'
          ? (record.actividad_otros_detalle || 'Otros')
          : record.actividad_realizada.replace(/_/g, ' '),
        horasRegistradas: Number(record.horas) + (Number(record.minutos) / 60),
        isFacturable: record.tipo_negocio !== 'otros', // Heuristic if column missing
        tipoNegocio: record.tipo_negocio
      })).sort((a: any, b: any) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useFetchReporteResumen = (filtros?: Partial<IReporteFiltros>) => {
  return useQuery({
    queryKey: ['reporte-resumen', filtros],
    queryFn: async (): Promise<IReporteResumen> => {
      const data = await fetchReportData(filtros);

      let totalHorasFacturables = 0;
      let totalHorasNoFacturables = 0;

      data.forEach((record: any) => {
        const horas = Number(record.horas) + (Number(record.minutos) / 60);
        const isFacturable = record.tipo_negocio !== 'otros'; // Simple logic

        if (isFacturable) {
          totalHorasFacturables += horas;
        } else {
          totalHorasNoFacturables += horas;
        }
      });

      const totalHoras = totalHorasFacturables + totalHorasNoFacturables;
      const utilizacionEquipo = totalHoras > 0
        ? Math.round((totalHorasFacturables / totalHoras) * 100)
        : 0;

      return {
        totalHorasFacturables,
        totalHorasNoFacturables,
        utilizacionEquipo,
        desviacionPresupuestada: 0, // Placeholder as we miss project budget links here
      };
    },
    staleTime: 5 * 60 * 1000,
  });
};
