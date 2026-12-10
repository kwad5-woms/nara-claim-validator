import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ModalHost from './components/ModalHost';
import PortalLayout from './components/PortalLayout';
import { PortalProvider, usePortal } from './context/PortalContext';
import DashboardPage from './pages/DashboardPage';
import DetailClaimPage from './pages/DetailClaimPage';
import DetailSpkPage from './pages/DetailSpkPage';
import LoginPage from './pages/LoginPage';
import ProfilPage from './pages/ProfilPage';
import ProsesCetakSpkPage from './pages/ProsesCetakSpkPage';
import RiwayatValidasiPage from './pages/RiwayatValidasiPage';
import SedangDivalidasiPage from './pages/SedangDivalidasiPage';
import TugasBaruPage from './pages/TugasBaruPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = usePortal();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function PublicLoginRoute() {
  const { isAuthenticated } = usePortal();
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return <LoginPage />;
}

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<PublicLoginRoute />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <PortalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="tugas-baru" element={<TugasBaruPage />} />
          <Route path="sedang-divalidasi" element={<SedangDivalidasiPage />} />
          <Route path="detail-claim/:claimId" element={<DetailClaimPage />} />
          <Route path="riwayat-validasi" element={<RiwayatValidasiPage />} />
          <Route path="proses-kirim-spk" element={<ProsesCetakSpkPage />} />
          <Route
            path="proses-cetak-spk"
            element={<Navigate to="/proses-kirim-spk" replace />}
          />
          <Route path="detail-spk/:claimId" element={<DetailSpkPage />} />
          <Route path="profil" element={<ProfilPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      <ModalHost />
    </>
  );
}

export default function App() {
  return (
    <PortalProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PortalProvider>
  );
}
