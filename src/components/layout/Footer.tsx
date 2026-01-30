import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-neutral-200 mt-auto">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-neutral-500">
                    <div className="flex items-center space-x-1">
                        <span>© {currentYear} Nexus Pro. Hecho con</span>
                        <Heart className="w-4 h-4 text-red-500 fill-current" />
                        <span>por el equipo de ingeniería.</span>
                    </div>

                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-accent-600 transition-colors">Términos</a>
                        <a href="#" className="hover:text-accent-600 transition-colors">Privacidad</a>
                        <a href="#" className="hover:text-accent-600 transition-colors">Soporte</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
