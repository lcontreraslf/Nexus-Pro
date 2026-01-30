export interface IEmpleado {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'socio' | 'empleado';
  avatar?: string;
  horasRegistradas30Dias: number;
  estado: 'activo' | 'inactivo';
  fechaRegistro: string;
}

export interface ICliente {
  id: string;
  nombre: string;
  rut: string;
  giro: string;
  holdingGrupo: string;
  tipoNegocio: 'contrato' | 'proyecto' | 'propuesta';
  valorHoraUF: number;
  activo: boolean;
  fechaCreacion: string;
  contactoPrincipal: string;
  email: string;
  telefono: string;
  estado: 'activo' | 'suspendido' | 'potencial';
  proyectosActivos: number;
}

export interface IClienteFormData {
  nombre: string;
  rut: string;
  giro: string;
  holdingGrupo: string;
  tipoNegocio: string;
  valorHoraUF: string;
}

export interface IProyecto {
  id: string;
  clienteId: string;
  clienteNombre?: string;
  nombre: string;
  descripcion: string;
  tipo: 'auditoria' | 'consultoria' | 'contabilidad' | 'fiscal';
  estado: 'activo' | 'cerrado';
  fechaInicio: string;
  fechaFin?: string;
  presupuestoHoras: number;
  horasConsumidas: number;
  responsableId: string;
}

export interface IRegistroTiempo {
  id: string;
  empleadoId: string;
  empresaId: string;
  tipoNegocio: 'auditoria' | 'consultoria' | 'contabilidad' | 'fiscal' | 'otros';
  fecha: string;
  horas: number;
  minutos: number;
  actividadRealizada: 'operacion_renta' | 'despejar_observacion_sii' | 'otros';
  actividadOtrosDetalle?: string;
  estado: 'completado' | 'aprobado';
  isFacturable: boolean;
}

export interface ITimeTrackerFormData {
  empresaId: string;
  tipoNegocio: string;
  fecha: string;
  horas: string;
  minutos: string;
  actividadRealizada: string;
  actividadOtrosDetalle?: string;
}

export interface IReporteResumen {
  totalHorasFacturables: number;
  totalHorasNoFacturables: number;
  utilizacionEquipo: number;
  desviacionPresupuestada: number;
}

export interface IReporteDetalle {
  id: string;
  fecha: string;
  empleadoNombre: string;
  clienteNombre: string;
  tarea: string;
  horasRegistradas: number;
  isFacturable: boolean;
  tipoNegocio: string;
}

export interface IReporteFiltros {
  fechaInicio: string;
  fechaFin: string;
  empleadoIds: string[];
  clienteIds: string[];
}
