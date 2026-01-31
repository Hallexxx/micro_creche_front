import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {Building2, MapPin, Plus, Edit2, Trash2, Users, Baby, Calendar, Search} from 'lucide-react'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function MicroCrechesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { microCreches, activeMicroCreche, setActiveMicroCreche } = useMicroCreche()
  const [searchQuery, setSearchQuery] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredMicroCreches = microCreches.filter(mc =>
    mc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mc.city?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (user?.role !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-[#0B1220] mb-2">Accès réservé aux administrateurs</h2>
          <p className="text-gray-600">Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Mes Micro-Crèches</h1>
          <p className="text-gray-600 mt-1">Gérez vos établissements et passez de l'un à l'autre facilement</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Créer une micro-crèche
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Rechercher une micro-crèche..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF] transition-all"
        />
      </div>

      {/* Grid of Micro-Crèches */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMicroCreches.map((mc, index) => (
          <motion.div
            key={mc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`bg-white rounded-2xl border-2 overflow-hidden cursor-pointer transition-all hover:shadow-xl group ${
              activeMicroCreche?.id === mc.id ? 'border-[#1E63FF] shadow-lg' : 'border-gray-200'
            }`}
            onClick={() => navigate(`/app/micro-creches/${mc.id}`)}
          >
            {/* Image */}
            <div className="relative h-48 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] overflow-hidden">
              {mc.photo ? (
                <img src={mc.photo} alt={mc.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-white/30" />
                </div>
              )}
              
              {activeMicroCreche?.id === mc.id && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-white rounded-full text-xs font-bold text-[#1E63FF]">
                  Active
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#0B1220] mb-2 group-hover:text-[#1E63FF] transition-colors">
                {mc.name}
              </h3>
              
              {mc.address && (
                <div className="flex items-start gap-2 text-gray-600 text-sm mb-4">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{mc.address}, {mc.city} {mc.postalCode}</span>
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-3 bg-[#F5F8FF] rounded-xl">
                  <Users className="w-5 h-5 text-[#1E63FF] mx-auto mb-1" />
                  <div className="text-lg font-bold text-[#0B1220]">{mc.employeeCount || 0}</div>
                  <div className="text-xs text-gray-600">Employés</div>
                </div>
                <div className="text-center p-3 bg-[#F5F8FF] rounded-xl">
                  <Baby className="w-5 h-5 text-[#1E63FF] mx-auto mb-1" />
                  <div className="text-lg font-bold text-[#0B1220]">{mc.childCount || 0}</div>
                  <div className="text-xs text-gray-600">Enfants</div>
                </div>
                <div className="text-center p-3 bg-[#F5F8FF] rounded-xl">
                  <Calendar className="w-5 h-5 text-[#1E63FF] mx-auto mb-1" />
                  <div className="text-lg font-bold text-[#0B1220]">{mc.capacity || 0}</div>
                  <div className="text-xs text-gray-600">Places</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    // TODO: Edit modal
                  }}
                  className="flex-1 py-2 px-4 bg-[#F5F8FF] text-[#1E63FF] rounded-xl hover:bg-[#1E63FF] hover:text-white transition-all font-medium flex items-center justify-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Modifier
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (confirm(`Êtes-vous sûr de vouloir supprimer "${mc.name}" ?`)) {
                      // TODO: Delete
                    }
                  }}
                  className="py-2 px-4 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredMicroCreches.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-[#0B1220] mb-2">Aucune micro-crèche trouvée</h3>
          <p className="text-gray-600 mb-6">Commencez par créer votre première micro-crèche</p>
          <button onClick={() => setShowCreateModal(true)} className="btn-primary">
            <Plus className="w-5 h-5 mr-2 inline" />
            Créer une micro-crèche
          </button>
        </div>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
              onClick={() => setShowCreateModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
            >
              <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-6">Créer une micro-crèche</h2>
                
                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault()
                  // TODO: Create micro-crèche
                  setShowCreateModal(false)
                }}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom de la micro-crèche *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                      placeholder="Les Petits Lutins"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Adresse *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                        placeholder="12 rue des Enfants"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ville *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                        placeholder="Paris"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Code postal *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                        placeholder="75001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Capacité d'accueil *
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                        placeholder="10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Photo (URL)
                    </label>
                    <input
                      type="url"
                      className="w-full px-4 py-3 bg-[#F5F8FF] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF]/20 focus:border-[#1E63FF]"
                      placeholder="https://..."
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button type="submit" className="btn-primary flex-1">
                      Créer la micro-crèche
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="btn-secondary"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}