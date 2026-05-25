import { NavLink } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import { 
  LayoutDashboard, Calendar, CheckSquare, Timer, 
  BarChart3, MessageSquare, TrendingUp, FileText, LogOut 
} from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/planner', label: 'Smart Plan', icon: Calendar },
  { path: '/tasks', label: 'Tasks', icon: CheckSquare },
  { path: '/pomodoro', label: 'Pomodoro', icon: Timer },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/ai-chat', label: 'AI Chat', icon: MessageSquare },
  { path: '/performance', label: 'Performance', icon: TrendingUp },
  { path: '/reports', label: 'Reports', icon: FileText },
]

export default function Sidebar() {
  const dispatch = useDispatch()

  return (
    <div className="w-64 bg-white/80 backdrop-blur-sm border-r border-gray-200 p-4 h-screen sticky top-0">
      <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-8">
        AI StudyFlow
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
        <button
          onClick={() => dispatch(logout())}
          className="flex items-center gap-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 w-full mt-8"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  )
}