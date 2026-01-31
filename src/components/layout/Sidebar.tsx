import { motion } from 'framer-motion'
import {Home, Calendar, Users, Baby, Building, User, Bell, LogOut, ChevronRight, Menu, X, FileText, UserCircle, BabyIcon} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useMicroCreche } from '../../contexts/MicroCrecheContext'

const navigation = [
  { name: 'Dashboard', href: '/app', icon: Home },
  { name: 'Planning Employés', href: '/app/planning-employes', icon: Calendar },
  { name: 'Planning Enfants', href: '/app/planning-enfants', icon: Baby },
  { name: 'Employés', href: '/app/employes', icon: Users, adminOnly: true },
  { name: 'Enfants', href: '/app/enfants', icon: BabyIcon, adminOnly: true },
  { name: 'Micro-crèches', href: '/app/micro-creches', icon: Building, adminOnly: true },
  { name: 'Mon Profil', href: '/app/profil', icon: User },
  { name: 'Documents', href: '/app/documents', icon: FileText, adminOnly: true },
  { name: 'Initialiser DB', href: '/app/admin/init', icon: Building, adminOnly: true },
]

export default function Sidebar() {
  const { user, signOut, isAdmin } = useAuth()
  const { activeMicroCreche } = useMicroCreche()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-[#0B1220] hover:shadow-xl transition-shadow"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for Mobile */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="lg:translate-x-0 fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-xl flex items-center justify-center">
              <Baby className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-[#0B1220] text-lg">PlanningCrèche</h1>
              <p className="text-xs text-gray-500">{activeMicroCreche?.name || 'Sélectionner...'}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            if (item.adminOnly && !isAdmin) return null

            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `nav-item ${isActive ? 'active' : ''}`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
                <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </NavLink>
            )
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <NavLink
            to="/notifications"
            className="nav-item"
            onClick={() => setIsOpen(false)}
          >
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
            <span className="ml-auto bg-[#1E63FF] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </NavLink>

          <button onClick={signOut} className="nav-item w-full text-left text-red-600 hover:bg-red-50">
            <LogOut className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}
