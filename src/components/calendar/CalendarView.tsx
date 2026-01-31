import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, User, FileText, X} from 'lucide-react'
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'

export type CalendarEvent = {
  id: string
  title: string
  start: string
  end: string
  type: 'employee' | 'child'
  color: string
  status?: string
  location?: string
  notes?: string
  metadata?: any
}

type ViewMode = 'day' | 'week'

type CalendarViewProps = {
  events: CalendarEvent[]
  onEventClick?: (event: CalendarEvent) => void
  onEventDrop?: (eventId: string, newStart: string, newEnd: string) => void
  onSlotDoubleClick?: (date: Date, hour: number) => void
  canEdit?: boolean
}

export default function CalendarView({ events, onEventClick, onSlotDoubleClick, canEdit = false }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<ViewMode>('week')

  const goToToday = () => setCurrentDate(new Date())
  const goToPrevious = () => {
    if (viewMode === 'week') setCurrentDate(subWeeks(currentDate, 1))
    else setCurrentDate(addDays(currentDate, -1))
  }
  const goToNext = () => {
    if (viewMode === 'week') setCurrentDate(addWeeks(currentDate, 1))
    else setCurrentDate(addDays(currentDate, 1))
  }

  const getWeekDays = () => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 })
    return Array.from({ length: 7 }, (_, i) => addDays(start, i))
  }

  const hours = Array.from({ length: 12 }, (_, i) => i + 7) // 7h à 18h

  const getEventsForSlot = (date: Date, hour: number) => {
    return events.filter(event => {
      const eventStart = parseISO(event.start)
      const eventHour = eventStart.getHours()
      return isSameDay(eventStart, date) && eventHour === hour
    })
  }

  const formatTime = (dateStr: string) => {
    return format(parseISO(dateStr), 'HH:mm')
  }

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={goToPrevious}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-200 hover:border-[#1E63FF] hover:bg-[#F5F8FF] transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <button
            onClick={goToToday}
            className="btn-secondary text-sm"
          >
            Aujourd'hui
          </button>

          <button
            onClick={goToNext}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-200 hover:border-[#1E63FF] hover:bg-[#F5F8FF] transition-all"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex items-center gap-2 ml-4">
            <CalendarIcon className="w-5 h-5 text-[#1E63FF]" />
            <h2 className="text-lg font-bold text-[#0B1220]">
              {format(currentDate, viewMode === 'week' ? "'Semaine du' d MMMM" : "EEEE d MMMM yyyy", { locale: fr })}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('day')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              viewMode === 'day'
                ? 'bg-[#1E63FF] text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-[#1E63FF] hover:bg-[#F5F8FF]'
            }`}
          >
            Jour
          </button>
          <button
            onClick={() => setViewMode('week')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              viewMode === 'week'
                ? 'bg-[#1E63FF] text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-[#1E63FF] hover:bg-[#F5F8FF]'
            }`}
          >
            Semaine
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Days Header */}
            <div className={`grid ${viewMode === 'week' ? 'grid-cols-8' : 'grid-cols-2'} border-b border-gray-200 bg-[#F5F8FF]`}>
              <div className="p-4 text-sm font-medium text-gray-500">Horaire</div>
              {(viewMode === 'week' ? getWeekDays() : [currentDate]).map((day, index) => (
                <div
                  key={index}
                  className={`p-4 text-center ${
                    isSameDay(day, new Date()) ? 'bg-[#1E63FF]/10' : ''
                  }`}
                >
                  <div className="text-xs font-medium text-gray-500 uppercase">
                    {format(day, 'EEE', { locale: fr })}
                  </div>
                  <div className={`text-lg font-bold mt-1 ${
                    isSameDay(day, new Date()) ? 'text-[#1E63FF]' : 'text-[#0B1220]'
                  }`}>
                    {format(day, 'd')}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="divide-y divide-gray-100">
              {hours.map(hour => (
                <div key={hour} className={`grid ${viewMode === 'week' ? 'grid-cols-8' : 'grid-cols-2'}`}>
                  <div className="p-4 text-sm font-medium text-gray-500 bg-[#F5F8FF]">
                    {hour}:00
                  </div>
                  {(viewMode === 'week' ? getWeekDays() : [currentDate]).map((day, dayIndex) => {
                    const slotEvents = getEventsForSlot(day, hour)
                    
                    return (
                      <div
                        key={dayIndex}
                        onDoubleClick={() => onSlotDoubleClick?.(day, hour)}
                        className={`p-2 min-h-[80px] transition-colors cursor-pointer ${
                          isSameDay(day, new Date()) ? 'bg-[#F5F8FF]/30' : 'hover:bg-gray-50'
                        }`}
                        title="Double-cliquez pour créer un événement"
                      >
                        <div className="space-y-1">
                          {slotEvents.map(event => (
                            <motion.div
                              key={event.id}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className={`${event.color} p-3 rounded-xl text-white cursor-pointer group hover:scale-[1.02] hover:shadow-lg transition-all duration-200`}
                              onClick={() => onEventClick?.(event)}
                            >
                              <div className="font-medium text-sm truncate">{event.title}</div>
                              <div className="text-xs opacity-90 mt-1 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTime(event.start)} - {formatTime(event.end)}
                              </div>
                              {event.location && (
                                <div className="text-xs opacity-80 mt-1 flex items-center gap-1 truncate">
                                  <MapPin className="w-3 h-3" />
                                  {event.location}
                                </div>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {canEdit && (
        <div className="text-xs text-gray-400 text-center">
          💡 Cliquez sur un événement pour voir les détails
        </div>
      )}
    </div>
  )
}

// EventDetailsPanel Component
type EventDetailsPanelProps = {
  event: CalendarEvent | null
  isOpen: boolean
  onClose: () => void
  canEdit?: boolean
  onDelete?: (id: string) => void
}

export function EventDetailsPanel({ event, isOpen, onClose, canEdit, onDelete, onEdit }: EventDetailsPanelProps) {
  if (!event) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className={`inline-block px-3 py-1 rounded-lg text-xs font-medium mb-3 ${
                    event.type === 'employee' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {event.type === 'employee' ? 'Employé' : 'Enfant'}
                  </div>
                  <h2 className="text-2xl font-bold text-[#0B1220]">{event.title}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Event Color */}
              <div className={`h-24 ${event.color} rounded-2xl`} />

              {/* Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#1E63FF]" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-500">Horaires</div>
                    <div className="text-[#0B1220] font-medium">
                      {format(parseISO(event.start), 'HH:mm', { locale: fr })} - {format(parseISO(event.end), 'HH:mm', { locale: fr })}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {format(parseISO(event.start), 'EEEE d MMMM yyyy', { locale: fr })}
                    </div>
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#1E63FF]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500">Lieu</div>
                      <div className="text-[#0B1220] font-medium">{event.location}</div>
                    </div>
                  </div>
                )}

                {event.status && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-[#1E63FF]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500">Statut</div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                        {event.status === 'confirmed' ? 'Confirmé' : event.status}
                      </div>
                    </div>
                  </div>
                )}

                {event.notes && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-[#1E63FF]" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500">Notes</div>
                      <div className="text-[#0B1220]">{event.notes}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              {canEdit && (
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button className="btn-primary flex-1">
                    Modifier
                  </button>
                  <button
                    onClick={() => {
                      if (onDelete) {
                        onDelete(event.id)
                        onClose()
                      }
                    }}
                    className="btn-secondary text-red-600 hover:bg-red-50"
                  >
                    Supprimer
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
