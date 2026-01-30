import React from 'react';
import { Search, UserPlus } from 'lucide-react';

interface UsuariosToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onInviteUser: () => void;
}

export const UsuariosToolbar: React.FC<UsuariosToolbarProps> = ({
  searchTerm,
  onSearchChange,
  onInviteUser,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-card p-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Buscar usuario por nombre o email..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg shadow-sm text-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        <button
          onClick={onInviteUser}
          className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold text-white transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
        >
          <UserPlus className="w-5 h-5" strokeWidth={2.5} />
          <span>Agregar Nuevo Usuario</span>
        </button>
      </div>
    </div>
  );
};
