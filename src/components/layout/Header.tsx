import {Bell, Search, ChevronDown, User, Settings, LogOut} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { useMicroCreche } from '../../contexts/MicroCrecheContext'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MicroCrecheSelector from '../ui/MicroCrecheSelector'

export default function Header() {
  const { user, userProfile, logout } = useAuth()
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/90">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un employé, enfant, événement..."
              className="w-full pl-12 pr-4 py-3 bg-[#F5F8FF] border border-transparent rounded-2xl text-sm text-[#0B1220] placeholder-gray-400 focus:outline-none focus:border-[#1E63FF] focus:ring-2 focus:ring-[#1E63FF]/20 transition-all"
            />
          </div>
        </div>

        {/* Micro-crèche Selector */}
        <MicroCrecheSelector />

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-11 h-11 bg-[#F5F8FF] rounded-xl flex items-center justify-center text-[#0B1220] hover:bg-[#1E63FF]/10 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1E63FF] text-white text-xs font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </motion.button>

          {/* User Menu */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-3 px-4 py-2 bg-[#F5F8FF] rounded-2xl hover:bg-[#1E63FF]/10 transition-colors"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-xl flex items-center justify-center text-white font-bold text-sm">
                {user?.email?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-[#0B1220]">
                  {user?.email || 'Utilisateur'}
                </p>
                <p className="text-xs text-gray-500">
                  {userProfile?.role === 'ADMIN' ? 'Administrateur' : 'Employé'}
                </p>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showMenu ? 'rotate-180' : ''}`} />
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {showMenu && (
                <>
                  {/* Backdrop */}
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowMenu(false)}
                  />

                  {/* Menu */}
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-gray-200 shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-100">
                      <p className="font-semibold text-[#0B1220]">{user?.email}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {userProfile?.role === 'ADMIN' ? 'Compte Administrateur' : 'Compte Employé'}
                      </p>
                    </div>

                    <div className="p-2">
                      <button
                        onClick={() => {
                          navigate('/app/profil')
                          setShowMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-[#0B1220] hover:bg-[#F5F8FF] rounded-xl transition-colors"
                      >
                        <User className="w-5 h-5 text-gray-400" />
                        <span className="font-medium">Mon profil</span>
                      </button>

                      <button
                        onClick={() => {
                          navigate('/app/parametres')
                          setShowMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-[#0B1220] hover:bg-[#F5F8FF] rounded-xl transition-colors"
                      >
                        <Settings className="w-5 h-5 text-gray-400" />
                        <span className="font-medium">Paramètres</span>
                      </button>

                      <div className="my-2 border-t border-gray-100" />

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Déconnexion</span>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
