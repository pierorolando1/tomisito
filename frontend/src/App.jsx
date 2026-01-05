import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Clientes } from './pages/Clientes';
import { Empresas } from './pages/Empresas';
import { Servicios } from './pages/Servicios';
import { Contratos } from './pages/Contratos';
import { OfertasLaborales } from './pages/OfertasLaborales';
import { Postulaciones } from './pages/Postulaciones';
import { Catalogos } from './pages/Catalogos';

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
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="empresas" element={<Empresas />} />
            <Route path="servicios" element={<Servicios />} />
            <Route path="contratos" element={<Contratos />} />
            <Route path="ofertas" element={<OfertasLaborales />} />
            <Route path="postulaciones" element={<Postulaciones />} />
            <Route path="catalogos" element={<Catalogos />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

