import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {ArrowLeft, Mail, Phone, Calendar, Briefcase, Clock, FileText, Edit2, Save, X, Plus} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { loadEmployees, Employee } from '../data/employeesData'
import { Document, documentsService } from '../services/documentsService'
import DocumentCard from '../components/documents/DocumentCard'
import UploadDocumentModal from '../components/documents/UploadDocumentModal'
import Tabs from '../components/ui/Tabs'
import EmptyState from '../components/ui/EmptyState'
import LoadingSpinner from '../components/ui/LoadingSpinner'

interface WeekSchedule {
  monday: { start: string; end: string }
  tuesday: { start: string; end: string }
  wednesday: { start: string; end: string }
  thursday: { start: string; end: string }
  friday: { start: string; end: string }
}

// Helper to parse time range string like "08:00-16:00" to { start, end }
function parseTimeRange(range: string): { start: string; end: string } {
  if (!range || range === '') return { start: '', end: '' }
  const [start, end] = range.split('-')
  return { start: start || '', end: end || '' }
}

// Helper to calculate total weekly hours from employee data
function calculateWeeklyHoursFromEmployee(weeklyHours: Employee['weeklyHours']): number {
  let total = 0
  Object.values(weeklyHours).forEach(range => {
    const { start, end } = parseTimeRange(range)
    if (start && end) {
      const startDate = new Date(`2000-01-01T${start}`)
      const endDate = new Date(`2000-01-01T${end}`)
      const hours = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60)
      total += hours
    }
  })
  return total
}

export default function EmployeeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, userProfile } = useAuth()
  const [activeTab, setActiveTab] = useState('info')
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [documents, setDocuments] = useState<Document[]>([])
  const [showUploadModal, setShowUploadModal] = useState(false)

  const mockEmployees = loadEmployees()
  const employee = mockEmployees.find(e => e.id === id)
  const isAdmin = userProfile?.role === 'ADMIN'
  const isOwnProfile = user?.userId === id

  // Calculate total weekly hours from employee data
  const totalWeeklyHours = employee ? calculateWeeklyHoursFromEmployee(employee.weeklyHours) : 35

  const [formData, setFormData] = useState({
    firstName: employee?.firstName || '',
    lastName: employee?.lastName || '',
    email: employee?.email || '',
    phone: employee?.phone || '',
    role: employee?.role || '',
    contractType: employee?.contractType || 'CDI',
    weeklyHours: totalWeeklyHours,
    hireDate: employee?.startDate || ''
  })

  // Initialize schedule from employee data
  const [schedule, setSchedule] = useState<WeekSchedule>(() => {
    if (employee?.weeklyHours) {
      return {
        monday: parseTimeRange(employee.weeklyHours.monday),
        tuesday: parseTimeRange(employee.weeklyHours.tuesday),
        wednesday: parseTimeRange(employee.weeklyHours.wednesday),
        thursday: parseTimeRange(employee.weeklyHours.thursday),
        friday: parseTimeRange(employee.weeklyHours.friday)
      }
    }
    return {
      monday: { start: '08:00', end: '16:00' },
      tuesday: { start: '08:00', end: '16:00' },
      wednesday: { start: '08:00', end: '16:00' },
      thursday: { start: '08:00', end: '16:00' },
      friday: { start: '08:00', end: '16:00' }
    }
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
        ownerType: 'employee',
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
    // TODO: Save to backend
    console.log('Saving employee data:', formData, schedule)
    setIsEditing(false)
  }

  const calculateTotalHours = () => {
    let total = 0
    Object.values(schedule).forEach(day => {
      if (day.start && day.end) {
        const start = new Date(`2000-01-01T${day.start}`)
        const end = new Date(`2000-01-01T${day.end}`)
        const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60)
        total += hours
      }
    })
    return total
  }

  if (!employee) {
    return (
      <EmptyState
        icon={<Briefcase className="w-16 h-16 text-gray-300" />}
        title="Employé introuvable"
        description="Cet employé n'existe pas ou a été supprimé"
        action={{ label: 'Retour à la liste', onClick: () => navigate('/app/employes') }}
      />
    )
  }

  const tabs = [
    { id: 'info', label: 'Informations', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'schedule', label: 'Horaires', icon: <Clock className="w-4 h-4" /> },
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" />, count: documents.length }
  ]

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/app/employes')}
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
          <div className={`w-24 h-24 rounded-2xl ${employee.color} flex items-center justify-center text-3xl font-bold text-white shrink-0`}>
            {employee.initials}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#0B1220] mb-2">
              {employee.firstName} {employee.lastName}
            </h1>
            <p className="text-gray-600 mb-4">{employee.role}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {employee.email}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {employee.phone}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {totalWeeklyHours}h/semaine
              </div>
            </div>
          </div>

          {/* Actions */}
          {(isAdmin || isOwnProfile) && (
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
          <h2 className="text-xl font-bold text-[#0B1220] mb-6">Informations personnelles</h2>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Poste</label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type de contrat</label>
              <select
                value={formData.contractType}
                onChange={(e) => setFormData({ ...formData, contractType: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              >
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
                <option value="Stage">Stage</option>
                <option value="Alternance">Alternance</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Heures hebdomadaires</label>
              <input
                type="number"
                value={formData.weeklyHours}
                onChange={(e) => setFormData({ ...formData, weeklyHours: Number(e.target.value) })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date d'embauche</label>
              <input
                type="date"
                value={formData.hireDate}
                onChange={(e) => setFormData({ ...formData, hireDate: e.target.value })}
                disabled={!isEditing}
                className="input-field"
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
            <h2 className="text-xl font-bold text-[#0B1220]">Planning hebdomadaire</h2>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total hebdomadaire</p>
              <p className="text-2xl font-bold text-[#1E63FF]">{calculateTotalHours()}h</p>
            </div>
          </div>

          <div className="space-y-4">
            {Object.entries(schedule).map(([day, times]) => (
              <div key={day} className="flex items-center gap-4">
                <div className="w-32 font-medium text-gray-700 capitalize">{day}</div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Début</label>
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
                    <label className="block text-xs text-gray-500 mb-1">Fin</label>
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
              description="Aucun document n'a été ajouté pour cet employé"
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
        prefilledOwnerType="employee"
        microCrecheId="mc-1"
        uploadedBy={user?.userId || 'unknown'}
      />
    </div>
  )
}
