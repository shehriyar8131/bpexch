import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginScreen from './components/LoginScreen.jsx'
import DashboardPage from './components/dashboard/DashboardPage.jsx'

async function demoLogin() {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return { error: null }
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/User/Login" element={<LoginScreen onLogin={demoLogin} redirectTo="/Admin/Dashboard" />} />
        <Route path="/Admin/Dashboard" element={<DashboardPage />} />
        <Route path="*" element={<Navigate to="/User/Login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
