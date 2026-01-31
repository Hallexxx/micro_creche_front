import { useState } from 'react'
import { motion } from 'framer-motion'
import {Baby, Search, Filter, Calendar, Plus, X} from 'lucide-react'
import CalendarView, { CalendarEvent, EventDetailsPanel } from '../components/calendar/CalendarView'
import { useAuth } from '../contexts/AuthContext'
import { children, groups, childrenSchedule } from '../data/mockData'

export default function ChildrenPage() {
  const { isAdmin } = useAuth()
  const [selectedChild, setSelectedChild] = useState<string>('')
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [groupFilter, setGroupFilter] = useState('')
  const [showAllSchedules, setShowAllSchedules] = useState(true)

  // isAdmin is already provided by the context

  // Filter events based on selection
  const displayedEvents = showAllSchedules
    ? childrenSchedule.filter(e => !groupFilter || e.metadata?.groupId === groupFilter)
    : childrenSchedule.filter(e => e.metadata?.childId === selectedChild)

  // Filter children based on search and group
  const filteredChildren = children.filter(child => {
    const matchesSearch = `${child.firstName} ${child.lastName}`.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGroup = !groupFilter || child.groupId === groupFilter
    return matchesSearch && matchesGroup
  })

  const selectedChildData = children.find(c => c.id === selectedChild)

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event)
    setIsPanelOpen(true)
  }

  const handleDeleteEvent = (id: string) => {
    console.log('Delete event:', id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Planning Enfants</h1>
          <p className="text-gray-500 mt-1">Gérez les présences et horaires des enfants</p>
        </div>
        {isAdmin && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Ajouter une présence
          </button>
        )}
      </motion.div>

      {/* View Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Affichage</span>
          <div className="flex gap-2">
            <button
              onClick={() => {
                setShowAllSchedules(false)
                if (!selectedChild && filteredChildren.length > 0) {
                  setSelectedChild(filteredChildren[0].id)
                }
              }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                !showAllSchedules
                  ? 'bg-[#1E63FF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Par enfant
            </button>
            <button
              onClick={() => setShowAllSchedules(true)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                showAllSchedules
                  ? 'bg-[#1E63FF] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Vue globale
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Children List Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="card sticky top-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#0B1220]">Enfants</h2>
              <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <Baby className="w-4 h-4 text-purple-600" />
              </div>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent text-sm"
              />
            </div>

            {/* Group Filter */}
            <div className="mb-4">
              <select
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent text-sm"
              >
                <option value="">Tous les groupes</option>
                {groups.map(group => (
                  <option key={group.id} value={group.id}>{group.name}</option>
                ))}
              </select>
            </div>

            {/* Children List */}
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {filteredChildren.map((child) => {
                const childGroup = groups.find(g => g.id === child.groupId)
                return (
                  <button
                    key={child.id}
                    onClick={() => {
                      setSelectedChild(child.id)
                      setShowAllSchedules(false)
                    }}
                    className={`w-full p-3 rounded-xl text-left transition-all ${
                      selectedChild === child.id && !showAllSchedules
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        selectedChild === child.id && !showAllSchedules
                          ? 'bg-white/20 text-white'
                          : 'bg-gradient-to-br from-purple-500 to-purple-600 text-white'
                      }`}>
                        {child.firstName[0]}{child.lastName[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">
                          {child.firstName} {child.lastName}
                        </div>
                        <div className={`text-xs truncate ${
                          selectedChild === child.id && !showAllSchedules ? 'text-white/80' : 'text-gray-500'
                        }`}>
                          {childGroup?.name} • {child.age} ans
                        </div>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Calendar + Details */}
        <div className="lg:col-span-3 space-y-6">
          {/* Selected Child Card */}
          {selectedChildData && !showAllSchedules && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                    {selectedChildData.firstName[0]}{selectedChildData.lastName[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B1220]">
                      {selectedChildData.firstName} {selectedChildData.lastName}
                    </h2>
                    <p className="text-gray-500 mt-1">
                      {groups.find(g => g.id === selectedChildData.groupId)?.name} • {selectedChildData.age} ans
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-sm">
                      <div className="text-gray-600">
                        <span className="font-medium">Parents :</span> {selectedChildData.guardians.map(g => g.name).join(', ')}
                      </div>
                    </div>
                    {selectedChildData.allergies && (
                      <div className="mt-3 flex items-center gap-2">
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-medium">
                          ⚠️ Allergies : {selectedChildData.allergies}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <CalendarView
              events={displayedEvents}
              onEventClick={handleEventClick}
              canEdit={isAdmin}
            />
          </motion.div>
        </div>
      </div>

      {/* Event Details Panel */}
      <EventDetailsPanel
        event={selectedEvent}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        canEdit={isAdmin}
        onDelete={handleDeleteEvent}
      />
    </div>
  )
}
