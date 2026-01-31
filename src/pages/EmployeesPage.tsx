import { useState } from 'react'
import { motion } from 'framer-motion'
import {Users, Search, Filter, Phone, Mail, Briefcase, X, Plus} from 'lucide-react'
import CalendarView, { CalendarEvent, EventDetailsPanel } from '../components/calendar/CalendarView'
import { useAuth } from '../contexts/AuthContext'
import { users as employees, employeeSchedule as employeeEvents } from '../data/mockData'

export default function EmployeesPage() {
  const { isAdmin, userProfile } = useAuth()
  const [selectedEmployee, setSelectedEmployee] = useState<string>(isAdmin ? employees[0].id : userProfile?.userId || employees[0].id)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showAllSchedules, setShowAllSchedules] = useState(isAdmin)

  // Filter events based on selection
  const displayedEvents = showAllSchedules && isAdmin
    ? employeeEvents
    : employeeEvents.filter(e => e.metadata?.userId === selectedEmployee)

  // Filter employees based on search
  const filteredEmployees = employees.filter(emp => 
    `${emp.firstName} ${emp.lastName} ${emp.position}`.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedEmployeeData = employees.find(e => e.id === selectedEmployee)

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
          <h1 className="text-3xl font-bold text-[#0B1220]">Planning Employés</h1>
          <p className="text-gray-500 mt-1">
            {isAdmin ? 'Gérez les plannings de tous les employés' : 'Consultez votre planning personnel'}
          </p>
        </div>
        {isAdmin && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Ajouter un shift
          </button>
        )}
      </motion.div>

      {/* View Toggle (Admin only) */}
      {isAdmin && (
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
                onClick={() => setShowAllSchedules(false)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  !showAllSchedules
                    ? 'bg-[#1E63FF] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Par employé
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
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Employee List Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="card sticky top-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[#0B1220]">Employés</h2>
              <div className="w-8 h-8 bg-[#1E63FF]/10 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-[#1E63FF]" />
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

            {/* Employee List */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredEmployees.map((emp) => (
                <button
                  key={emp.id}
                  onClick={() => {
                    setSelectedEmployee(emp.id)
                    setShowAllSchedules(false)
                  }}
                  className={`w-full p-3 rounded-xl text-left transition-all ${
                    selectedEmployee === emp.id && !showAllSchedules
                      ? 'bg-[#1E63FF] text-white shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                      selectedEmployee === emp.id && !showAllSchedules
                        ? 'bg-white/20 text-white'
                        : `bg-gradient-to-br ${emp.color} text-white`
                    }`}>
                      {emp.firstName[0]}{emp.lastName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">
                        {emp.firstName} {emp.lastName}
                      </div>
                      <div className={`text-xs truncate ${
                        selectedEmployee === emp.id && !showAllSchedules ? 'text-white/80' : 'text-gray-500'
                      }`}>
                        {emp.position}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Calendar + Details */}
        <div className="lg:col-span-3 space-y-6">
          {/* Selected Employee Card */}
          {selectedEmployeeData && !showAllSchedules && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-xl bg-gradient-to-br ${selectedEmployeeData.color} text-white`}>
                    {selectedEmployeeData.firstName[0]}{selectedEmployeeData.lastName[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B1220]">
                      {selectedEmployeeData.firstName} {selectedEmployeeData.lastName}
                    </h2>
                    <p className="text-gray-500 mt-1">{selectedEmployeeData.position}</p>
                    <div className="flex items-center gap-4 mt-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4" />
                        {selectedEmployeeData.email}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="w-4 h-4" />
                        {selectedEmployeeData.phone}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase className="w-4 h-4" />
                        {selectedEmployeeData.contract}
                      </div>
                    </div>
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
