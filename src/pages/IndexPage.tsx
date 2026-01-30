import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Users,
  Building2,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  LogOut,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Footer } from '../components/layout/Footer';

const features = [
  {
    icon: Clock,
    title: 'Control Horario',
    description:
      'Registra y gestiona el tiempo dedicado a cada proyecto con precisión y facilidad.',
  },
  {
    icon: Building2,
    title: 'Gestión de Clientes',
    description: 'Administra tu cartera de clientes con información completa y actualizada.',
  },
  {
    icon: BarChart3,
    title: 'Reportes Detallados',
    description: 'Obtén insights valiosos con reportes y análisis en tiempo real.',
  },
  {
    icon: Users,
    title: 'Gestión de Equipos',
    description: 'Coordina y supervisa el trabajo de tu equipo de manera eficiente.',
  },
  {
    icon: Shield,
    title: 'Seguridad Avanzada',
    description: 'Protección de datos empresariales con los más altos estándares de seguridad.',
  },
  {
    icon: Zap,
    title: 'Automatización',
    description: 'Automatiza procesos repetitivos y enfócate en lo que realmente importa.',
  },
];

const benefits = [
  'Aumenta la productividad de tu equipo hasta un 40%',
  'Reduce el tiempo administrativo en un 60%',
  'Mejora la precisión en la facturación',
  'Toma decisiones basadas en datos reales',
  'Escala tu negocio sin complicaciones',
];

export const IndexPage: React.FC = () => {
  const { isAuthenticated, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      <nav className="border-b border-neutral-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-600 to-emerald flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-neutral-900">Nexus Pro</span>
            </div>
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 text-neutral-700 hover:text-accent-700 font-medium transition-colors"
                  >
                    Ir al Dashboard
                  </Link>
                  <button
                    onClick={() => logout()}
                    className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Salir</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-neutral-700 hover:text-accent-700 font-medium transition-colors"
                  >
                    Ingresar
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-2 bg-gradient-to-r from-accent-600 to-emerald text-white rounded-lg font-semibold hover:from-accent-700 hover:to-emerald-dark transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-50 via-emerald-50 to-neutral-50 opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
              Gestión Empresarial
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-600 to-emerald">
                Simplificada y Potente
              </span>
            </h1>
            <p className="text-xl text-neutral-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Nexus Pro es la plataforma modular que necesitas para gestionar tu empresa de manera
              eficiente. Control horario, gestión de clientes y mucho más en un solo lugar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-600 to-emerald text-white rounded-lg font-semibold hover:from-accent-700 hover:to-emerald-dark transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Comenzar Gratis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-4 border-2 border-neutral-300 text-neutral-700 rounded-lg font-semibold hover:border-accent-600 hover:text-accent-700 transition-all"
              >
                Ver Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Características Principales
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Todo lo que necesitas para gestionar tu empresa de manera profesional
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all border border-neutral-200 hover:border-accent-300"
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-accent-100 to-emerald-50 flex items-center justify-center mb-5">
                <feature.icon className="w-7 h-7 text-accent-700" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-3">{feature.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-accent-600 via-accent-700 to-emerald py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Potencia tu Negocio con Nexus Pro
              </h2>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start text-white">
                    <CheckCircle2 className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-4 bg-white text-accent-700 rounded-lg font-semibold hover:bg-neutral-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 mt-8"
              >
                Comenzar Ahora
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="h-4 bg-white/30 rounded w-3/4"></div>
                  <div className="h-4 bg-white/30 rounded w-1/2"></div>
                  <div className="h-32 bg-white/20 rounded-lg mt-6"></div>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="h-24 bg-white/20 rounded-lg"></div>
                    <div className="h-24 bg-white/20 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-neutral-50 to-accent-50 rounded-2xl p-12 text-center border border-neutral-200">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            ¿Listo para transformar tu gestión empresarial?
          </h2>
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            Únete a cientos de empresas que ya confían en Nexus Pro para gestionar sus operaciones
            diarias.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-600 to-emerald text-white rounded-lg font-semibold hover:from-accent-700 hover:to-emerald-dark transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Crear Cuenta Gratuita
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};
