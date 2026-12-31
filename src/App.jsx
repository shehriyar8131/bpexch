import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginScreen from './components/LoginScreen.jsx'

async function demoLogin() {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return { error: null }
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/User/Login" element={<LoginScreen onLogin={demoLogin} />} />
        <Route path="*" element={<Navigate to="/User/Login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
