import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Plus, Search, Mail, Phone, Clock, Edit, Trash2, Eye, Calendar} from 'lucide-react'
import { Employee, loadEmployees, deleteEmployee, getEmployeesByMicroCreche } from '../data/employeesData'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { useNavigate } from 'react-router-dom'

export default function EmployeesListPage() {
  const { activeMicroCreche } = useMicroCreche()
  const { isAdmin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  
  const [employees, setEmployees] = useState<Employee[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')

  useEffect(() => {
    loadData()
  }, [activeMicroCreche])

  const loadData = () => {
    if (activeMicroCreche) {
      const data = getEmployeesByMicroCreche(activeMicroCreche.id)
      setEmployees(data)
    }
  }

  const handleDelete = (id: string) => {
    if (!isAdmin()) {
      showToast('Seuls les administrateurs peuvent supprimer', 'error')
      return
    }
    if (confirm('Confirmer la suppression ?')) {
      deleteEmployee(id)
      loadData()
      showToast('Employé supprimé', 'success')
    }
  }

  const calculateWeeklyHours = (weeklyHours: Employee['weeklyHours']) => {
    let total = 0
    Object.values(weeklyHours).forEach(hours => {
      if (hours) {
        const [start, end] = hours.split('-')
        const [startH, startM] = start.split(':').map(Number)
        const [endH, endM] = end.split(':').map(Number)
        total += (endH * 60 + endM) - (startH * 60 + startM)
      }
    })
    return (total / 60).toFixed(1)
  }

  const filteredEmployees = employees.filter(emp => {
    const matchSearch = emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       emp.lastName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchRole = roleFilter === 'all' || emp.role === roleFilter
    return matchSearch && matchRole
  })

  const roles = Array.from(new Set(employees.map(e => e.role)))

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Employés</h1>
          <p className="text-gray-600 mt-1">{filteredEmployees.length} employé(s)</p>
        </div>
        {isAdmin() && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Ajouter un employé
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un employé..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
          >
            <option value="all">Tous les rôles</option>
            {roles.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee, index) => (
          <motion.div
            key={employee.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            {/* Avatar */}
            <div className="relative h-32 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] p-4">
              <div className="absolute -bottom-12 left-4">
                <img
                  src={employee.avatar}
                  alt={`${employee.firstName} ${employee.lastName}`}
                  className="w-24 h-24 rounded-2xl border-4 border-white object-cover shadow-lg"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className={`px-3 py-1 rounded-lg text-xs font-medium text-white ${
                  employee.contractType === 'CDI' ? 'bg-green-500' : 'bg-orange-500'
                }`}>
                  {employee.contractType}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 pt-14">
              <h3 className="text-xl font-bold text-[#0B1220]">
                {employee.firstName} {employee.lastName}
              </h3>
              <p className="text-[#1E63FF] font-medium text-sm mt-1">{employee.role}</p>
              <p className="text-gray-500 text-sm">{employee.position}</p>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{employee.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{calculateWeeklyHours(employee.weeklyHours)}h/semaine</span>
                </div>
              </div>

              {/* Weekly Schedule Preview */}
              <div className="mt-4 p-3 bg-[#F5F8FF] rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#1E63FF]" />
                  <span className="text-xs font-medium text-gray-700">Cette semaine</span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {['L', 'M', 'M', 'J', 'V'].map((day, i) => {
                    const dayKey = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'][i] as keyof Employee['weeklyHours']
                    const hasShift = !!employee.weeklyHours[dayKey]
                    return (
                      <div
                        key={i}
                        className={`text-center py-1 rounded text-xs font-medium ${
                          hasShift ? 'bg-[#1E63FF] text-white' : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {day}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/app/employes/${employee.id}`)}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#F5F8FF] text-[#1E63FF] font-medium text-sm hover:bg-[#1E63FF] hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Détails
                </button>
                {isAdmin() && (
                  <>
                    <button className="p-2 rounded-xl bg-[#F5F8FF] text-[#1E63FF] hover:bg-[#1E63FF] hover:text-white transition-all">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun employé trouvé</p>
        </div>
      )}
    </div>
  )
}