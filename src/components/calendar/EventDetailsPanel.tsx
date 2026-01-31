import { motion, AnimatePresence } from 'framer-motion'
import {X, Clock, User, Baby, MapPin} from 'lucide-react'
import { CalendarEvent } from './CalendarView'
import { format, parseISO } from 'date-fns'
import { fr } from 'date-fns/locale'

type EventDetailsPanelProps = {
  event: CalendarEvent | null
  isOpen: boolean
  onClose: () => void
  canEdit: boolean
  onDelete?: (id: string) => void
}

export default function EventDetailsPanel({ event, isOpen, onClose, canEdit, onDelete }: EventDetailsPanelProps) {
  if (!event) return null

  const startDate = parseISO(event.start)
  const endDate = parseISO(event.end)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className={`p-6 ${event.color} text-white`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
                  <div className="flex items-center gap-2 text-white/90">
                    {event.type === 'employee' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Baby className="w-4 h-4" />
                    )}
                    <span className="text-sm">{event.type === 'employee' ? 'Employé' : 'Enfant'}</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Date & Time */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#1E63FF]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Date et horaires</p>
                    <p className="font-semibold text-[#0B1220]">
                      {format(startDate, 'EEEE d MMMM yyyy', { locale: fr })}
                    </p>
                    <p className="text-gray-600 mt-1">
                      {format(startDate, 'HH:mm')} - {format(endDate, 'HH:mm')}
                    </p>
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#1E63FF]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Lieu</p>
                      <p className="font-semibold text-[#0B1220]">{event.location}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Notes */}
              {event.notes && (
                <div className="p-4 bg-[#F5F8FF] rounded-2xl">
                  <p className="text-sm font-semibold text-[#0B1220] mb-2">Notes</p>
                  <p className="text-gray-700 text-sm">{event.notes}</p>
                </div>
              )}

              {/* Status */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Statut :</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  event.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  event.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {event.status === 'confirmed' ? 'Confirmé' :
                   event.status === 'pending' ? 'En attente' : 'Annulé'}
                </span>
              </div>

              {/* Actions */}
              {canEdit && (
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <button className="btn-primary w-full">
                    Modifier
                  </button>
                  {onDelete && (
                    <button
                      onClick={() => {
                        if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
                          onDelete(event.id)
                          onClose()
                        }
                      }}
                      className="w-full py-3 px-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl font-medium transition-colors"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
