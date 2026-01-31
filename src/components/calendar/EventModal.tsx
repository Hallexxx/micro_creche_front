import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {X, Calendar, Clock, MapPin, FileText, Tag, Palette} from 'lucide-react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { EventFormData } from '../../hooks/useEvents'
import { CalendarEvent } from './CalendarView'

type EventModalProps = {
  isOpen: boolean
  onClose: () => void
  onSave: (data: Partial<CalendarEvent>) => void
  event?: CalendarEvent | null
  mode?: 'create' | 'edit'
  initialDate?: { date: Date, hour: number } | null
}

const COLORS = [
  { name: 'Bleu', value: 'bg-blue-500' },
  { name: 'Violet', value: 'bg-purple-500' },
  { name: 'Rose', value: 'bg-pink-500' },
  { name: 'Vert', value: 'bg-green-500' },
  { name: 'Orange', value: 'bg-orange-500' },
  { name: 'Turquoise', value: 'bg-teal-500' },
  { name: 'Indigo', value: 'bg-indigo-500' },
  { name: 'Rouge', value: 'bg-red-500' }
]

const STATUSES = ['confirmed', 'pending', 'cancelled']

export default function EventModal({ isOpen, onClose, onSave, event, initialData }: EventModalProps) {
  const [formData, setFormData] = useState<EventFormData>({
    title: '',
    start: '',
    end: '',
    type: 'employee',
    color: 'bg-blue-500',
    status: 'confirmed',
    location: '',
    notes: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title,
        start: event.start,
        end: event.end,
        type: event.type,
        color: event.color,
        status: event.status || 'confirmed',
        location: event.location || '',
        notes: event.notes || ''
      })
    } else if (initialData) {
      setFormData(prev => ({ ...prev, ...initialData }))
    }
  }, [event, initialData])

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est obligatoire'
    }

    if (!formData.start) {
      newErrors.start = 'La date de début est obligatoire'
    }

    if (!formData.end) {
      newErrors.end = 'La date de fin est obligatoire'
    }

    if (formData.start && formData.end && new Date(formData.end) <= new Date(formData.start)) {
      newErrors.end = 'La fin doit être après le début'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSave(formData)
      onClose()
      resetForm()
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      start: '',
      end: '',
      type: 'employee',
      color: 'bg-blue-500',
      status: 'confirmed',
      location: '',
      notes: ''
    })
    setErrors({})
  }

  const handleClose = () => {
    onClose()
    resetForm()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <form onSubmit={handleSubmit}>
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-3xl">
                  <h2 className="text-2xl font-bold text-[#0B1220]">
                    {event ? 'Modifier l\'événement' : 'Créer un événement'}
                  </h2>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5">
                  {/* Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Tag className="w-4 h-4 inline mr-2" />
                      Type d'événement
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, type: 'employee' }))}
                        className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                          formData.type === 'employee'
                            ? 'bg-[#1E63FF] text-white shadow-lg shadow-blue-500/30'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        👤 Employé
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, type: 'child' }))}
                        className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                          formData.type === 'child'
                            ? 'bg-[#1E63FF] text-white shadow-lg shadow-blue-500/30'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        👶 Enfant
                      </button>
                    </div>
                  </div>

                  {/* Titre */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Titre *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Ex: Sophie Martin - Service matin"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.title ? 'border-red-500' : 'border-gray-200'
                      } focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent`}
                    />
                    {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Début *
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.start.slice(0, 16)}
                        onChange={e => setFormData(prev => ({ ...prev, start: e.target.value }))}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.start ? 'border-red-500' : 'border-gray-200'
                        } focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent`}
                      />
                      {errors.start && <p className="text-red-500 text-sm mt-1">{errors.start}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Fin *
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.end.slice(0, 16)}
                        onChange={e => setFormData(prev => ({ ...prev, end: e.target.value }))}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.end ? 'border-red-500' : 'border-gray-200'
                        } focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent`}
                      />
                      {errors.end && <p className="text-red-500 text-sm mt-1">{errors.end}</p>}
                    </div>
                  </div>

                  {/* Couleur */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Palette className="w-4 h-4 inline mr-2" />
                      Couleur
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                      {COLORS.map(color => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                          className={`p-4 rounded-xl ${color.value} hover:scale-105 transition-transform relative ${
                            formData.color === color.value ? 'ring-4 ring-[#1E63FF] ring-offset-2' : ''
                          }`}
                        >
                          {formData.color === color.value && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                                ✓
                              </div>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Lieu */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Lieu
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Ex: Salle Bébés"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                    />
                  </div>

                  {/* Statut */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Statut
                    </label>
                    <select
                      value={formData.status}
                      onChange={e => setFormData(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                    >
                      <option value="confirmed">Confirmé</option>
                      <option value="pending">En attente</option>
                      <option value="cancelled">Annulé</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Notes
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Notes complémentaires..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent resize-none"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex gap-3 rounded-b-3xl">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-secondary flex-1"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    {event ? 'Enregistrer' : 'Créer'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}