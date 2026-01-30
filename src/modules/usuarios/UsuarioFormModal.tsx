import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Save, UserPlus } from 'lucide-react';
import { usuarioSchema, UsuarioFormData } from '../../utils/schemas';
import { useUsuarioMutations } from '../../hooks/api/useUsuarios';
import { IEmpleado } from '../../types';

interface UsuarioFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  usuarioToEdit?: IEmpleado | null;
}

export const UsuarioFormModal: React.FC<UsuarioFormModalProps> = ({
  isOpen,
  onClose,
  usuarioToEdit
}) => {
  const { createUsuario, updateUsuario } = useUsuarioMutations();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchema),
    defaultValues: {
      nombre: '',
      email: '',
      rol: 'empleado',
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (usuarioToEdit) {
        reset({
          nombre: usuarioToEdit.nombre,
          email: usuarioToEdit.email,
          rol: usuarioToEdit.rol,
        });
      } else {
        reset({
          nombre: '',
          email: '',
          rol: 'empleado',
        });
      }
    }
  }, [isOpen, usuarioToEdit, reset]);

  const onSubmit = async (data: UsuarioFormData) => {
    try {
      if (usuarioToEdit) {
        await updateUsuario.mutateAsync({
          id: usuarioToEdit.id,
          ...data,
        });
        alert('Usuario actualizado exitosamente');
      } else {
        await createUsuario.mutateAsync(data);
        alert('Usuario invitado exitosamente');
      }
      onClose();
    } catch (error) {
      console.error('Error saving usuario:', error);
      alert('Error al guardar el usuario');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-white rounded-xl shadow-card-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between rounded-t-xl z-10">
          <h2 className="text-xl font-bold text-neutral-900">
            {usuarioToEdit ? 'Editar Usuario' : 'Agregar Nuevo Usuario'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          {!usuarioToEdit && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800">
                <span className="font-semibold">Nota:</span> Se enviará un email de invitación al
                correo proporcionado con instrucciones para establecer una contraseña.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-semibold text-neutral-700 mb-2"
              >
                Nombre Completo *
              </label>
              <input
                type="text"
                id="nombre"
                {...register('nombre')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="Ej: Juan Pérez"
              />
              {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                Email Corporativo *
              </label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                placeholder="usuario@nexuspro.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="rol" className="block text-sm font-semibold text-neutral-700 mb-2">
              Rol / Nivel de Acceso *
            </label>
            <select
              id="rol"
              {...register('rol')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            >
              <option value="">Seleccionar rol...</option>
              <option value="admin">Admin - Acceso total al sistema</option>
              <option value="socio">Socio - Acceso a gestión de proyectos e informes</option>
              <option value="empleado">Empleado - Acceso básico y registro de tiempo</option>
            </select>
            {errors.rol && <p className="mt-1 text-sm text-red-600">{errors.rol.message}</p>}
            <p className="mt-2 text-xs text-neutral-500">
              Los permisos de acceso se asignan según el rol seleccionado (RBAC)
            </p>
          </div>

          <div className="border-t border-neutral-200 pt-4">
            <h4 className="text-sm font-semibold text-neutral-700 mb-3">
              Permisos según Rol (Vista Previa)
            </h4>
            <div className="space-y-2 text-xs text-neutral-600">
              <div className="flex items-start space-x-2">
                <span className="inline-block w-16 font-medium text-red-700">Admin:</span>
                <span>Gestión completa de usuarios, clientes, proyectos e informes</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="inline-block w-16 font-medium text-blue-700">Socio:</span>
                <span>Visualización y edición de clientes, proyectos e informes</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="inline-block w-16 font-medium text-gray-700">Empleado:</span>
                <span>Registro de tiempo y visualización de proyectos asignados</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-3 rounded-lg font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-50"
            >
              {usuarioToEdit ? <Save className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
              <span>{usuarioToEdit ? 'Actualizar Usuario' : 'Agregar Nuevo Usuario'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
