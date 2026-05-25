import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Planner from './pages/Planner'
import Tasks from './pages/Tasks'
import Pomodoro from './pages/Pomodoro'
import Analytics from './pages/Analytics'
import AIChat from './pages/AIChat'
import Performance from './pages/Performance'
import Reports from './pages/Reports'

// Authenticated layout (with Sidebar)
function AuthenticatedApp() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 overflow-y-auto h-screen">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/pomodoro" element={<Pomodoro />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth)

  return (
    !isAuthenticated ? <Login /> : <AuthenticatedApp />
  )
}

export default App