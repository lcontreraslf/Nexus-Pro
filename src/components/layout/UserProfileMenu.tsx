import React, { useState, useRef, useEffect } from 'react';
import { LogOut, User, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export const UserProfileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-2 py-2 rounded-lg hover:bg-neutral-800/50 transition-all duration-200 w-full"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-emerald flex items-center justify-center shadow-md">
          <span className="text-white font-semibold text-sm">
            {user?.nombre.charAt(0).toUpperCase() || 'U'}
          </span>
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-medium text-white truncate">{user?.nombre || 'Usuario'}</p>
          <p className="text-xs text-neutral-400 capitalize">{user?.rol || 'Empleado'}</p>
        </div>
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-card-lg border border-neutral-200 overflow-hidden">
          <div className="py-1">
            <button
              onClick={() => {
                navigate('/dashboard/configuracion');
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <User className="w-5 h-5" strokeWidth={2} />
              <span className="font-medium">Mi Perfil</span>
            </button>
            <button
              onClick={() => {
                navigate('/dashboard/configuracion');
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <Settings className="w-5 h-5" strokeWidth={2} />
              <span className="font-medium">Configuración</span>
            </button>
            <div className="border-t border-neutral-200 my-1"></div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-5 h-5" strokeWidth={2} />
              <span className="font-medium">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
