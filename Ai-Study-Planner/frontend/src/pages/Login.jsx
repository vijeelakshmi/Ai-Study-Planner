import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login, register } from '../services/auth'
import { setCredentials } from '../store/authSlice'
import toast from 'react-hot-toast'
import { Brain, Mail, Lock, User } from 'lucide-react'

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username.trim() || !password.trim()) {
      toast.error('Username and password are required')
      return
    }
    setLoading(true)
    try {
      if (isLogin) {
        // LOGIN
        const res = await login(username, password)
        dispatch(setCredentials({
          username: username,           // store username directly
          access: res.access,
          refresh: res.refresh
        }))
        toast.success('Welcome back!')
        navigate('/dashboard')
      } else {
        // REGISTRATION
        await register(username, email, password)
        // Auto login after successful registration
        const res = await login(username, password)
        dispatch(setCredentials({
          username: username,
          access: res.access,
          refresh: res.refresh
        }))
        toast.success('Account created! You are now logged in.')
        navigate('/dashboard')
      }
    } catch (err) {
      console.error('Auth error:', err.response?.data)
      let errorMsg = 'Authentication failed'
      if (err.response?.data?.username) errorMsg = err.response.data.username[0]
      else if (err.response?.data?.email) errorMsg = err.response.data.email[0]
      else if (err.response?.data?.detail) errorMsg = err.response.data.detail
      else if (err.response?.data?.non_field_errors) errorMsg = err.response.data.non_field_errors[0]
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-500">
      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-96">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <Brain size={48} className="text-purple-600" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI StudyFlow
          </h1>
          <p className="text-gray-500 mt-1">Your intelligent study companion</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          {!isLogin && (
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
          >
            {loading ? 'Please wait...' : (isLogin ? 'Login' : 'Register')}
          </button>
        </form>
        <p className="text-center mt-4 text-sm">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-purple-600 underline hover:text-purple-800"
          >
            {isLogin ? 'Create one' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  )
}