import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {Users, Baby, Calendar, Plus} from 'lucide-react'
import CalendarView, { CalendarEvent, EventDetailsPanel } from '../components/calendar/CalendarView'
import EventModal from '../components/calendar/EventModal'
import { useAuth } from '../contexts/AuthContext'
import { useEvents } from '../hooks/useEvents'
import { useToast } from '../contexts/ToastContext'

export default function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const { events, addEvent, updateEvent, deleteEvent } = useEvents()
  const { showToast } = useToast()
  
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create')
  const [modalInitialDate, setModalInitialDate] = useState<{ date: Date, hour: number } | null>(null)
  const [activeTab, setActiveTab] = useState<'both' | 'employees' | 'children'>('both')

  // Split events by type
  const employeeEvents = events.filter(e => e.type === 'employee')
  const childEvents = events.filter(e => e.type === 'child')

  // Get events based on active tab
  const getDisplayEvents = () => {
    if (activeTab === 'both') return events
    if (activeTab === 'employees') return employeeEvents
    return childEvents
  }

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event)
    setIsPanelOpen(true)
  }

  const handleSlotDoubleClick = (date: Date, hour: number) => {
    if (!isAdmin()) {
      showToast('Seuls les administrateurs peuvent créer des événements', 'error')
      return
    }
    setModalInitialDate({ date, hour })
    setModalMode('create')
    setSelectedEvent(null)
    setIsModalOpen(true)
  }

  const handleEditEvent = (event: CalendarEvent) => {
    if (!isAdmin()) {
      showToast('Seuls les administrateurs peuvent modifier des événements', 'error')
      return
    }
    setSelectedEvent(event)
    setModalMode('edit')
    setIsPanelOpen(false)
    setIsModalOpen(true)
  }

  const handleDeleteEvent = (id: string) => {
    if (!isAdmin()) {
      showToast('Seuls les administrateurs peuvent supprimer des événements', 'error')
      return
    }
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      deleteEvent(id)
      showToast('Événement supprimé avec succès', 'success')
      setIsPanelOpen(false)
    }
  }

  const handleSaveEvent = (eventData: Partial<CalendarEvent>) => {
    if (modalMode === 'create') {
      addEvent(eventData as Omit<CalendarEvent, 'id'>)
      showToast('Événement créé avec succès', 'success')
    } else if (selectedEvent) {
      updateEvent(selectedEvent.id, eventData)
      showToast('Événement modifié avec succès', 'success')
    }
    setIsModalOpen(false)
    setSelectedEvent(null)
    setModalInitialDate(null)
  }

  // Stats
  const stats = [
    { label: 'Employés', value: new Set(employeeEvents.map(e => e.title)).size, icon: Users, color: 'bg-blue-500' },
    { label: 'Enfants', value: new Set(childEvents.map(e => e.title)).size, icon: Baby, color: 'bg-purple-500' },
    { label: 'Événements', value: events.length, icon: Calendar, color: 'bg-green-500' }
  ]

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Planning Principal</h1>
          <p className="text-gray-600 mt-1">Vue globale des employés et enfants</p>
        </div>
        {isAdmin() && (
          <button
            onClick={() => {
              setModalMode('create')
              setSelectedEvent(null)
              setModalInitialDate(null)
              setIsModalOpen(true)
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Nouvel événement
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 p-6"
          >
            <div className="flex items-center gap-4">
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0B1220]">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs - Mobile */}
      <div className="lg:hidden flex gap-2">
        <button
          onClick={() => setActiveTab('both')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
            activeTab === 'both'
              ? 'bg-[#1E63FF] text-white'
              : 'bg-white border border-gray-200 text-gray-600'
          }`}
        >
          Tous
        </button>
        <button
          onClick={() => setActiveTab('employees')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
            activeTab === 'employees'
              ? 'bg-[#1E63FF] text-white'
              : 'bg-white border border-gray-200 text-gray-600'
          }`}
        >
          Employés
        </button>
        <button
          onClick={() => setActiveTab('children')}
          className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
            activeTab === 'children'
              ? 'bg-[#1E63FF] text-white'
              : 'bg-white border border-gray-200 text-gray-600'
          }`}
        >
          Enfants
        </button>
      </div>

      {/* Desktop - Split View */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-6">
        {/* Employés */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-[#1E63FF]" />
            <h2 className="text-xl font-bold text-[#0B1220]">Planning Employés</h2>
          </div>
          <CalendarView
            events={employeeEvents}
            onEventClick={handleEventClick}
            onSlotDoubleClick={handleSlotDoubleClick}
            canEdit={isAdmin()}
          />
        </div>

        {/* Enfants */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Baby className="w-5 h-5 text-[#1E63FF]" />
            <h2 className="text-xl font-bold text-[#0B1220]">Planning Enfants</h2>
          </div>
          <CalendarView
            events={childEvents}
            onEventClick={handleEventClick}
            onSlotDoubleClick={handleSlotDoubleClick}
            canEdit={isAdmin()}
          />
        </div>
      </div>

      {/* Mobile - Single View with Tabs */}
      <div className="lg:hidden">
        <CalendarView
          events={getDisplayEvents()}
          onEventClick={handleEventClick}
          onSlotDoubleClick={handleSlotDoubleClick}
          canEdit={isAdmin()}
        />
      </div>

      {/* Event Details Panel */}
      <EventDetailsPanel
        event={selectedEvent}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        canEdit={isAdmin()}
        onDelete={handleDeleteEvent}
        onEdit={() => selectedEvent && handleEditEvent(selectedEvent)}
      />

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedEvent(null)
          setModalInitialDate(null)
        }}
        onSave={handleSaveEvent}
        mode={modalMode}
        event={selectedEvent}
        initialDate={modalInitialDate}
      />
    </div>
  )
}