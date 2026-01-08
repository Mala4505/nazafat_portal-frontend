import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { UploadPage } from './pages/UploadPage';
import { GalleryPage } from './pages/GalleryPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ReportsPage } from './pages/ReportsPage';
import { useAuth } from './hooks/useAuth';
import { Loader2 } from 'lucide-react';
function ProtectedRoute({
  children
}: {
  children: React.ReactNode;
}) {
  const {
    isAuthenticated,
    isLoading
  } = useAuth();
  const location = useLocation();
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{
      from: location
    }} />;
  }
  return <>{children}</>;
}
export function App() {
  return <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/upload" element={<ProtectedRoute>
              <UploadPage />
            </ProtectedRoute>} />

        <Route path="/gallery" element={<ProtectedRoute>
              <GalleryPage />
            </ProtectedRoute>} />

        <Route path="/categories" element={<ProtectedRoute>
              <CategoriesPage />
            </ProtectedRoute>} />

        <Route path="/reports" element={<ProtectedRoute>
              <ReportsPage />
            </ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/upload" replace />} />
      </Routes>
    </BrowserRouter>;
}