import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardLayout from './components/layout/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import EmployeePlanning from './pages/EmployeesPage'
import ChildPlanning from './pages/ChildrenPage'
import ProfilePage from './pages/ProfilePage'
import SettingsPage from './pages/SettingsPage'
import AdminDocumentsPage from './pages/AdminDocumentsPage'
import AdminInitPage from './pages/AdminInitPage'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ToastProvider } from './contexts/ToastContext'
import { MicroCrecheProvider } from './contexts/MicroCrecheContext'
import EmployeesListPage from './pages/EmployeesListPage'
import ChildrenListPage from './pages/ChildrenListPage'
import CGUPage from './pages/CGUPage'
import CGVPage from './pages/CGVPage'
import PricingPage from './pages/PricingPage'
import MicroCrechesPage from './pages/MicroCrechesPage'
import OnboardingPage from './pages/OnboardingPage'
import SupportPage from './pages/SupportPage'
import DocumentsPage from './pages/DocumentsPage'
import EmployeeDetailPage from './pages/EmployeeDetailPage'
import ChildDetailPage from './pages/ChildDetailPage'
import MicroCrecheDetailPage from './pages/MicroCrecheDetailPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return isAdmin ? <>{children}</> : <Navigate to="/app" replace />
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/tarifs" element={<PricingPage />} />
        <Route path="/cgu" element={<CGUPage />} />
        <Route path="/cgv" element={<CGVPage />} />
        <Route path="/support" element={<SupportPage />} />

        {/* Routes protégées */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="planning-employes" element={<EmployeePlanning />} />
          <Route path="planning-enfants" element={<ChildPlanning />} />
          <Route path="employes" element={<EmployeesListPage />} />
          <Route path="employes/:id" element={<EmployeeDetailPage />} />
          <Route path="enfants" element={<ChildrenListPage />} />
          <Route path="enfants/:id" element={<ChildDetailPage />} />
          <Route path="micro-creches" element={<MicroCrechesPage />} />
          <Route path="micro-creches/:id" element={<MicroCrecheDetailPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="parametres" element={<SettingsPage />} />
          <Route 
            path="documents" 
            element={
              <AdminRoute>
                <AdminDocumentsPage />
              </AdminRoute>
            } 
          />
          <Route 
            path="admin/init" 
            element={
              <AdminRoute>
                <AdminInitPage />
              </AdminRoute>
            } 
          />
        </Route>

        {/* Redirection par défaut */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <MicroCrecheProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </MicroCrecheProvider>
    </AuthProvider>
  )
}

export default App
