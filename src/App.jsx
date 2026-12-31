import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginScreen from './components/LoginScreen.jsx'

// Demo login: koi bhi valid username (3-20 chars) + 6+ char password chalega.
// Apne backend se connect karne ke liye sirf ye function badlein.
async function demoLogin() {
  await new Promise((resolve) => setTimeout(resolve, 600))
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
