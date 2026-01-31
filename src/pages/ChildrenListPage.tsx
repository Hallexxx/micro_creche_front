import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Plus, Search, Users, Baby, Edit, Trash2, Eye, Calendar} from 'lucide-react'
import { Child, loadChildren, deleteChild, getChildrenByMicroCreche } from '../data/childrenData'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { format, differenceInMonths } from 'date-fns'
import { useNavigate } from 'react-router-dom'

export default function ChildrenListPage() {
  const { activeMicroCreche } = useMicroCreche()
  const { isAdmin } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  
  const [children, setChildren] = useState<Child[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [groupFilter, setGroupFilter] = useState<string>('all')

  useEffect(() => {
    loadData()
  }, [activeMicroCreche])

  const loadData = () => {
    if (activeMicroCreche) {
      const data = getChildrenByMicroCreche(activeMicroCreche.id)
      setChildren(data)
    }
  }

  const handleDelete = (id: string) => {
    if (!isAdmin()) {
      showToast('Seuls les administrateurs peuvent supprimer', 'error')
      return
    }
    if (confirm('Confirmer la suppression ?')) {
      deleteChild(id)
      loadData()
      showToast('Enfant supprimé', 'success')
    }
  }

  const getAge = (birthDate: string) => {
    const months = differenceInMonths(new Date(), new Date(birthDate))
    if (months < 12) return `${months} mois`
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12
    return `${years} an${years > 1 ? 's' : ''} ${remainingMonths > 0 ? `et ${remainingMonths} mois` : ''}`
  }

  const getDaysCount = (schedule: Child['schedule']) => {
    return Object.values(schedule).filter(s => s).length
  }

  const filteredChildren = children.filter(child => {
    const matchSearch = child.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       child.lastName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchGroup = groupFilter === 'all' || child.group === groupFilter
    return matchSearch && matchGroup
  })

  const groups = Array.from(new Set(children.map(c => c.group)))

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Enfants</h1>
          <p className="text-gray-600 mt-1">{filteredChildren.length} enfant(s)</p>
        </div>
        {isAdmin() && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Ajouter un enfant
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
                placeholder="Rechercher un enfant..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={groupFilter}
            onChange={e => setGroupFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
          >
            <option value="all">Tous les groupes</option>
            {groups.map(group => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Children Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChildren.map((child, index) => (
          <motion.div
            key={child.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
          >
            {/* Avatar */}
            <div className="relative h-32 bg-gradient-to-br from-purple-500 to-pink-500 p-4">
              <div className="absolute -bottom-12 left-4">
                <img
                  src={child.avatar}
                  alt={`${child.firstName} ${child.lastName}`}
                  className="w-24 h-24 rounded-2xl border-4 border-white object-cover shadow-lg"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white text-purple-700">
                  {child.group}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 pt-14">
              <h3 className="text-xl font-bold text-[#0B1220]">
                {child.firstName} {child.lastName}
              </h3>
              <p className="text-purple-600 font-medium text-sm mt-1">{getAge(child.birthDate)}</p>

              {/* Guardians */}
              <div className="mt-4 space-y-2">
                {child.guardians.slice(0, 2).map((guardian, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-700 truncate">{guardian.name}</div>
                      <div className="text-gray-500 text-xs truncate">{guardian.phone}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Schedule Preview */}
              <div className="mt-4 p-3 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  <span className="text-xs font-medium text-gray-700">
                    {getDaysCount(child.schedule)} jour(s)/semaine
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {['L', 'M', 'M', 'J', 'V'].map((day, i) => {
                    const dayKey = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'][i] as keyof Child['schedule']
                    const hasDay = !!child.schedule[dayKey]
                    return (
                      <div
                        key={i}
                        className={`text-center py-1 rounded text-xs font-medium ${
                          hasDay ? 'bg-purple-500 text-white' : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {day}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Allergies */}
              {child.allergies && (
                <div className="mt-3 p-2 bg-red-50 rounded-lg">
                  <p className="text-xs text-red-700 font-medium">⚠️ Allergie: {child.allergies}</p>
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => navigate(`/app/enfants/${child.id}`)}
                  className="flex-1 py-2 px-3 rounded-xl bg-purple-50 text-purple-600 font-medium text-sm hover:bg-purple-600 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Détails
                </button>
                {isAdmin() && (
                  <>
                    <button className="p-2 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition-all">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(child.id)}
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

      {filteredChildren.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Aucun enfant trouvé</p>
        </div>
      )}
    </div>
  )
}