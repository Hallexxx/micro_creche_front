import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {ArrowLeft, Users, Calendar, FileText, Edit2, Save, X, Plus, Baby} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { loadChildren } from '../data/childrenData'
import { Document, documentsService } from '../services/documentsService'
import DocumentCard from '../components/documents/DocumentCard'
import UploadDocumentModal from '../components/documents/UploadDocumentModal'
import Tabs from '../components/ui/Tabs'
import EmptyState from '../components/ui/EmptyState'
import LoadingSpinner from '../components/ui/LoadingSpinner'

interface WeekSchedule {
  monday: { attending: boolean; start: string; end: string }
  tuesday: { attending: boolean; start: string; end: string }
  wednesday: { attending: boolean; start: string; end: string }
  thursday: { attending: boolean; start: string; end: string }
  friday: { attending: boolean; start: string; end: string }
}

export default function ChildDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, userProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('info')
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [documents, setDocuments] = useState<Document[]>([])
  const [showUploadModal, setShowUploadModal] = useState(false)

  const mockChildren = loadChildren()
  const child = mockChildren.find(c => c.id === id)
  const isAdmin = userProfile?.role === 'ADMIN'

  const [formData, setFormData] = useState({
    firstName: child?.firstName || '',
    lastName: child?.lastName || '',
    birthDate: child?.birthDate || '',
    group: child?.group || '',
    parentName: child?.parentName || '',
    parentEmail: child?.parentEmail || '',
    parentPhone: child?.parentPhone || '',
    allergies: child?.allergies || '',
    notes: child?.notes || ''
  })

  const [schedule, setSchedule] = useState<WeekSchedule>({
    monday: { attending: true, start: '08:00', end: '17:00' },
    tuesday: { attending: true, start: '08:00', end: '17:00' },
    wednesday: { attending: false, start: '', end: '' },
    thursday: { attending: true, start: '08:00', end: '17:00' },
    friday: { attending: true, start: '08:00', end: '17:00' }
  })

  useEffect(() => {
    if (id) {
      loadDocuments()
    }
  }, [id])

  const loadDocuments = async () => {
    setLoading(true)
    try {
      const docs = await documentsService.listDocuments({
        ownerType: 'child',
        ownerId: id
      })
      setDocuments(docs)
    } catch (error) {
      console.error('Erreur chargement documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = () => {
    console.log('Saving child data:', formData, schedule)
    setIsEditing(false)
  }

  const getAttendingDays = () => {
    return Object.entries(schedule).filter(([_, day]) => day.attending).length
  }

  if (!child) {
    return (
      <EmptyState
        icon={<Baby className="w-16 h-16 text-gray-300" />}
        title="Enfant introuvable"
        description="Cet enfant n'existe pas ou a été retiré"
        action={{ label: 'Retour à la liste', onClick: () => navigate('/app/enfants') }}
      />
    )
  }

  const tabs = [
    { id: 'info', label: 'Informations', icon: <Baby className="w-4 h-4" /> },
    { id: 'schedule', label: 'Planning', icon: <Calendar className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" />, count: documents.length }
  ]

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/app/enfants')}
        className="flex items-center gap-2 text-gray-600 hover:text-[#1E63FF] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Retour à la liste
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-3xl font-bold text-white shrink-0">
            {child.initials}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#0B1220] mb-2">
              {child.firstName} {child.lastName}
            </h1>
            <p className="text-gray-600 mb-4">{child.group}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Parent: {child.parentName}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {getAttendingDays()} jours/semaine
              </div>
            </div>
          </div>

          {/* Actions */}
          {isAdmin && (
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Enregistrer
                  </button>
                  <button onClick={() => setIsEditing(false)} className="btn-secondary flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Annuler
                  </button>
                </>
              ) : (
                <button onClick={() => setIsEditing(true)} className="btn-primary flex items-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  Modifier
                </button>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} variant="underline" />

      {/* Tab Content */}
      {activeTab === 'info' && (
        <motion.div
          key="info"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <h2 className="text-xl font-bold text-[#0B1220] mb-6">Informations de l'enfant</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Groupe/Section</label>
              <input
                type="text"
                value={formData.group}
                onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom du parent</label>
              <input
                type="text"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email parent</label>
              <input
                type="email"
                value={formData.parentEmail}
                onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone parent</label>
              <input
                type="tel"
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
              <input
                type="text"
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                disabled={!isEditing}
                className="input-field"
                placeholder="Aucune allergie connue"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                disabled={!isEditing}
                className="input-field"
                rows={3}
                placeholder="Notes additionnelles..."
              />
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'schedule' && (
        <motion.div
          key="schedule"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#0B1220]">Jours et horaires de garde</h2>
            <div className="text-right">
              <p className="text-sm text-gray-500">Jours de présence</p>
              <p className="text-2xl font-bold text-[#1E63FF]">{getAttendingDays()}/5</p>
            </div>
          </div>

          <div className="space-y-4">
            {Object.entries(schedule).map(([day, times]) => (
              <div key={day} className="flex items-center gap-4 p-4 rounded-xl border border-gray-200">
                <input
                  type="checkbox"
                  checked={times.attending}
                  onChange={(e) => setSchedule({
                    ...schedule,
                    [day]: { ...times, attending: e.target.checked }
                  })}
                  disabled={!isEditing}
                  className="w-5 h-5 text-[#1E63FF] rounded focus:ring-[#1E63FF]"
                />
                <div className="w-32 font-medium text-gray-700 capitalize">{day}</div>
                {times.attending && (
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Arrivée</label>
                      <input
                        type="time"
                        value={times.start}
                        onChange={(e) => setSchedule({
                          ...schedule,
                          [day]: { ...times, start: e.target.value }
                        })}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Départ</label>
                      <input
                        type="time"
                        value={times.end}
                        onChange={(e) => setSchedule({
                          ...schedule,
                          [day]: { ...times, end: e.target.value }
                        })}
                        disabled={!isEditing}
                        className="input-field"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'documents' && (
        <motion.div
          key="documents"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {isAdmin && (
            <div className="flex justify-end">
              <button
                onClick={() => setShowUploadModal(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Ajouter un document
              </button>
            </div>
          )}

          {loading ? (
            <LoadingSpinner />
          ) : documents.length === 0 ? (
            <EmptyState
              icon={<FileText className="w-16 h-16 text-gray-300" />}
              title="Aucun document"
              description="Aucun document n'a été ajouté pour cet enfant"
              action={isAdmin ? {
                label: 'Ajouter un document',
                onClick: () => setShowUploadModal(true)
              } : undefined}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.map(doc => (
                <DocumentCard
                  key={doc.id}
                  document={doc}
                  onDownload={(d) => window.open(d.fileUrl, '_blank')}
                  showActions={true}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Upload Modal */}
      <UploadDocumentModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSuccess={loadDocuments}
        prefilledOwnerId={id}
        prefilledOwnerType="child"
        microCrecheId="mc-1"
        uploadedBy={user?.userId || 'unknown'}
      />
    </div>
  )
}
