
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import AuthProvider from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import USerForm from './pages/UserForm'

function App() {

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path='/'
              element={<LoginPage />}
            />

            <Route
              path='/dashboard'
              element={
              <ProtectedRoute>
              <Dashboard /></ProtectedRoute>} />
            <Route
              path='/users'
              element={<ProtectedRoute>
              <USerForm /></ProtectedRoute>} />

          </Routes>
        </BrowserRouter>
      </AuthProvider>



    </>
  )
}

export default App
