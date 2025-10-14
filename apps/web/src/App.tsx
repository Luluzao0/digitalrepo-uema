import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { DocumentsPage } from './pages/DocumentsPage'
import { ProcessesPage } from './pages/ProcessesPage'
import { SectorsPage } from './pages/SectorsPage'
import { SearchPage } from './pages/SearchPage'
import { AIAssistantPage } from './pages/AIAssistantPage'
import { useAuthStore } from './stores/authStore'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          
          <Route path="dashboard" element={
            <PrivateRoute>
              <DashboardPage />
            </PrivateRoute>
          } />
          
          <Route path="documents" element={
            <PrivateRoute>
              <DocumentsPage />
            </PrivateRoute>
          } />
          
          <Route path="processes" element={
            <PrivateRoute>
              <ProcessesPage />
            </PrivateRoute>
          } />
          
          <Route path="sectors" element={
            <PrivateRoute>
              <SectorsPage />
            </PrivateRoute>
          } />
          
          <Route path="search" element={
            <PrivateRoute>
              <SearchPage />
            </PrivateRoute>
          } />
          
          <Route path="ai-assistant" element={
            <PrivateRoute>
              <AIAssistantPage />
            </PrivateRoute>
          } />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
