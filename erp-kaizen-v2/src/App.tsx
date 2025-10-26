import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Dashboard } from '@pages/Dashboard/Dashboard'
import { ClientsPage } from '@pages/Clients/ClientsPage'
import { ClientDetail } from '@pages/ClientDetail'
import { ProjectsPage } from '@pages/Projects/ProjectsPage'
import { AuthPage } from '@pages/Auth/AuthPage'
import { ProtectedRoute } from '@components/ProtectedRoute'
import { Layout } from '@components/layout/Layout'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <Layout>
                <ClientsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients/:clientId/*"
          element={
            <ProtectedRoute>
              <Layout>
                <ClientDetail />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <Layout>
                <ProjectsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
