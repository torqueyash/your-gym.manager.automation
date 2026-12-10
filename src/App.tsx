import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@/hooks/useApp';
import { ToastProvider } from '@/components/Toast';
import AppLayout from '@/layouts/AppLayout';
import Login from '@/pages/Login';
import Home from '@/pages/Home';
import Fees from '@/pages/Fees';
import Attendance from '@/pages/Attendance';
import OwnerPanel from '@/pages/OwnerPanel';
import Profile from '@/pages/Profile';

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route element={<AppLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/fees" element={<Fees />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/owner" element={<OwnerPanel />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  );
}
