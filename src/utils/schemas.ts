import { z } from 'zod';

export const timeTrackerSchema = z
  .object({
    empresaId: z.string().min(1, 'Debe seleccionar una empresa'),
    tipoNegocio: z.string().min(1, 'Debe seleccionar el tipo de negocio'),
    fecha: z.string().min(1, 'Debe seleccionar una fecha'),
    horas: z.string().min(1, 'Debe ingresar las horas'),
    minutos: z.string().min(1, 'Debe ingresar los minutos'),
    actividadRealizada: z.string().min(1, 'Debe seleccionar la actividad realizada'),
    actividadOtrosDetalle: z.string().optional(),
  })
  .refine(
    (data) => {
      const horas = parseInt(data.horas);
      return !isNaN(horas) && horas >= 0 && horas <= 23;
    },
    {
      message: 'Las horas deben estar entre 0 y 23',
      path: ['horas'],
    }
  )
  .refine(
    (data) => {
      const minutos = parseInt(data.minutos);
      return !isNaN(minutos) && minutos >= 0 && minutos <= 59;
    },
    {
      message: 'Los minutos deben estar entre 0 y 59',
      path: ['minutos'],
    }
  )
  .refine(
    (data) => {
      if (data.actividadRealizada === 'otros') {
        return data.actividadOtrosDetalle && data.actividadOtrosDetalle.trim().length >= 5;
      }
      return true;
    },
    {
      message: 'Debe especificar la actividad (mínimo 5 caracteres)',
      path: ['actividadOtrosDetalle'],
    }
  );

export type TimeTrackerFormData = z.infer<typeof timeTrackerSchema>;

const validarRUT = (rut: string): boolean => {
  const rutLimpio = rut.replace(/[.-]/g, '');
  if (rutLimpio.length < 8) return false;

  const cuerpo = rutLimpio.slice(0, -1);
  const dv = rutLimpio.slice(-1).toUpperCase();

  if (!/^\d+$/.test(cuerpo)) return false;

  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo.charAt(i)) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const dvEsperado = 11 - (suma % 11);
  const dvCalculado = dvEsperado === 11 ? '0' : dvEsperado === 10 ? 'K' : dvEsperado.toString();

  return dv === dvCalculado;
};

export const clienteSchema = z.object({
  nombre: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  rut: z
    .string()
    .min(1, 'El RUT es obligatorio')
    .refine((rut) => validarRUT(rut), {
      message: 'RUT inválido. Formato: 12.345.678-9 o 12345678-9',
    }),
  giro: z
    .string()
    .min(3, 'El giro debe tener al menos 3 caracteres')
    .max(200, 'El giro no puede exceder 200 caracteres'),
  holdingGrupo: z.string().max(100, 'El holding/grupo no puede exceder 100 caracteres').optional(),
  tipoNegocio: z.string().min(1, 'Debe seleccionar el tipo de negocio'),
  contactoPrincipal: z.string().min(3, 'El contacto principal debe tener al menos 3 caracteres'),
  email: z.string().email('Debe ingresar un email válido'),
  telefono: z.string().min(8, 'Debe ingresar un teléfono válido (ej: +56...)'),
  valorHoraUF: z
    .string()
    .optional() // Making optional as it's not in the new form request clearly? User added contact/email/phone. 
    // Actually the previous file had valorHoraUF but my form doesn't show it?
    // Wait, let's check ClienteFormModal again. It does NOT have valorHoraUF/holdingGrupo inputs visible.
    // I should match the form inputs.
    .refine(
      (val) => {
        if (!val) return true;
        const num = parseFloat(val);
        return !isNaN(num) && num >= 0;
      },
      {
        message: 'El valor hora debe ser un número válido',
      }
    ),
});

// ... existing code ...

export type ClienteFormData = z.infer<typeof clienteSchema>;

export const proyectoSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  descripcion: z.string().optional(),
  clienteId: z.string().min(1, 'Debe seleccionar un cliente'),
  tipo: z.string().min(1, 'Debe seleccionar el tipo'),
  fechaInicio: z.string().min(1, 'La fecha de inicio es requerida'),
  presupuestoHoras: z.string().min(1, 'El presupuesto es requerido').refine(val => !isNaN(Number(val)) && Number(val) > 0, 'Debe ser mayor a 0'),
  responsableId: z.string().min(1, 'Debe asignar un responsable'),
});

export type ProyectoFormData = z.infer<typeof proyectoSchema>;

export const usuarioSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  email: z.string().email('Debe ingresar un email válido'),
  rol: z.enum(['admin', 'socio', 'empleado'], {
    message: 'Debe seleccionar un rol válido',
  }),
});

export type UsuarioFormData = z.infer<typeof usuarioSchema>;
