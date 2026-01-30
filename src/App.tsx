import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardHome } from './components/ui/DashboardHome';
import { TimeTrackingDashboard } from './modules/time-tracking/TimeTrackingDashboard';
import { ClientesPage } from './modules/clientes/ClientesPage';
import { ProyectosPage } from './modules/proyectos/ProyectosPage';
import { ReportesPage } from './modules/informes/ReportesPage';
import { UsuariosPage } from './modules/usuarios/UsuariosPage';
import { DocumentacionPage } from './modules/documentacion/DocumentacionPage';
import { PlaceholderPage } from './components/ui/PlaceholderPage';
import { IndexPage } from './pages/IndexPage';
import { AuthPage } from './pages/AuthPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { FileText, Settings } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="time-tracking" element={<TimeTrackingDashboard />} />
            <Route path="clientes" element={<ClientesPage />} />
            <Route path="proyectos" element={<ProyectosPage />} />
            <Route path="informes" element={<ReportesPage />} />
            <Route path="usuarios" element={<UsuariosPage />} />
            <Route path="documentacion" element={<DocumentacionPage />} />
            <Route
              path="configuracion"
              element={
                <PlaceholderPage
                  title="Configuración"
                  description="Ajusta las preferencias de tu cuenta y organización"
                  icon={Settings}
                />
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
