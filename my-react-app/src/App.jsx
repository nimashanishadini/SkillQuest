import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Register } from './pages/Register'
import { Login } from './pages/Login'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/dashboard" element={<div style={{ color: 'white', textAlign: 'center', paddingTop: '100px' }}>Dashboard (Coming Soon)</div>} />
      </Routes>
    </Router>
  )
}

export default App
