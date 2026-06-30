import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AuditLogProvider } from './context/AuditLogContext'
import { DataSourceProvider } from './context/DataSourceContext'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Shell from './components/layout/Shell'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import WorkbenchPage from './pages/WorkbenchPage'
import AuditLogPage from './pages/AuditLogPage'
import AuditDetailPage from './pages/AuditDetailPage'
import AdminConsolePage from './pages/AdminConsolePage'
import AutonomyPage from './pages/admin/AutonomyPage'
import IntegrationsPage from './pages/admin/IntegrationsPage'
import ModelsPage from './pages/admin/ModelsPage'
import './App.css'

function SiteFrame() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      {isHome && <NavBar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Shell><DashboardPage /></Shell></ProtectedRoute>} />
        <Route path="/workbench" element={<ProtectedRoute><Shell><WorkbenchPage /></Shell></ProtectedRoute>} />
        <Route path="/audit" element={<ProtectedRoute><Shell><AuditLogPage /></Shell></ProtectedRoute>} />
        <Route path="/audit/:decisionId" element={<ProtectedRoute><Shell><AuditDetailPage /></Shell></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><Shell><AdminConsolePage /></Shell></ProtectedRoute>} />
        <Route path="/admin/autonomy" element={<ProtectedRoute><Shell><AutonomyPage /></Shell></ProtectedRoute>} />
        <Route path="/admin/integrations" element={<ProtectedRoute><Shell><IntegrationsPage /></Shell></ProtectedRoute>} />
        <Route path="/admin/models" element={<ProtectedRoute><Shell><ModelsPage /></Shell></ProtectedRoute>} />
      </Routes>
      {isHome && <Footer />}
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <AuditLogProvider>
        <DataSourceProvider>
          <BrowserRouter>
            <SiteFrame />
          </BrowserRouter>
        </DataSourceProvider>
      </AuditLogProvider>
    </AuthProvider>
  )
}

export default App
