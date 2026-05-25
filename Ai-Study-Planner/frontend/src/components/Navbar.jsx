import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI StudyFlow
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-gray-700">Hi, {user?.username}</span>
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4">
          <div className="flex flex-col space-y-2">
            <span className="text-gray-700">Hi, {user?.username}</span>
            <button
              onClick={() => dispatch(logout())}
              className="bg-red-500 text-white px-3 py-1 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}