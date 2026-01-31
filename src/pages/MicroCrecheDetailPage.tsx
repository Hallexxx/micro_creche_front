import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {ArrowLeft, MapPin, Phone, Mail, Clock, Users, Baby, FileText, Edit2, Save, X, Plus} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { loadEmployees } from '../data/employeesData'
import { loadChildren } from '../data/childrenData'
import { Document, documentsService } from '../services/documentsService'
import DocumentCard from '../components/documents/DocumentCard'
import UploadDocumentModal from '../components/documents/UploadDocumentModal'
import Tabs from '../components/ui/Tabs'
import EmptyState from '../components/ui/EmptyState'
import LoadingSpinner from '../components/ui/LoadingSpinner'

export default function MicroCrecheDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, userProfile } = useAuth()
  const { microCreches, setActiveMicroCreche } = useMicroCreche()
  const [activeTab, setActiveTab] = useState('info')
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [documents, setDocuments] = useState<Document[]>([])
  const [showUploadModal, setShowUploadModal] = useState(false)

  const microCreche = microCreches.find(mc => mc.id === id)
  const isAdmin = userProfile?.role === 'ADMIN'

  const [formData, setFormData] = useState({
    name: microCreche?.name || '',
    address: microCreche?.address || '',
    city: microCreche?.city || '',
    phone: microCreche?.phone || '',
    email: microCreche?.email || '',
    capacity: microCreche?.capacity || 10,
    openingHours: microCreche?.openingHours || '07:00 - 19:00'
  })

  // Filtrer employees et children par micro-crèche
  const crecheEmployees = loadEmployees().filter(e => e.microCrecheId === id)
  const crecheChildren = loadChildren().filter(c => c.microCrecheId === id)

  useEffect(() => {
    if (id) {
      loadDocuments()
    }
  }, [id])

  const loadDocuments = async () => {
    setLoading(true)
    try {
      const docs = await documentsService.listDocuments({
        ownerType: 'microcreche',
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
    console.log('Saving micro-crèche data:', formData)
    setIsEditing(false)
  }

  const handleSetActive = () => {
    if (microCreche) {
      setActiveMicroCreche(microCreche)
      navigate('/app')
    }
  }

  if (!microCreche) {
    return (
      <EmptyState
        icon={<Users className="w-16 h-16 text-gray-300" />}
        title="Micro-crèche introuvable"
        description="Cette micro-crèche n'existe pas ou a été supprimée"
        action={{ label: 'Retour à la liste', onClick: () => navigate('/app/micro-creches') }}
      />
    )
  }

  const tabs = [
    { id: 'info', label: 'Informations', icon: <MapPin className="w-4 h-4" /> },
    { id: 'employees', label: 'Employés', icon: <Users className="w-4 h-4" />, count: crecheEmployees.length },
    { id: 'children', label: 'Enfants', icon: <Baby className="w-4 h-4" />, count: crecheChildren.length },
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" />, count: documents.length }
  ]

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/app/micro-creches')}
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
          {/* Photo */}
          <img
            src={microCreche.photo}
            alt={microCreche.name}
            className="w-24 h-24 rounded-2xl object-cover shrink-0"
          />

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#0B1220] mb-2">
              {microCreche.name}
            </h1>
            <p className="text-gray-600 mb-4">{microCreche.city}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {microCreche.address}
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Capacité: {microCreche.capacity} enfants
              </div>
            </div>
          </div>

          {/* Actions */}
          {isAdmin && (
            <div className="flex flex-col gap-2">
              <button onClick={handleSetActive} className="btn-secondary flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Définir comme active
              </button>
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
          <h2 className="text-xl font-bold text-[#0B1220] mb-6">Informations de la micro-crèche</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Capacité (enfants)</label>
              <input
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                disabled={!isEditing}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Horaires d'ouverture</label>
              <input
                type="text"
                value={formData.openingHours}
                onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                disabled={!isEditing}
                className="input-field"
                placeholder="Ex: 07:00 - 19:00"
              />
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'employees' && (
        <motion.div
          key="employees"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {crecheEmployees.length === 0 ? (
            <EmptyState
              icon={<Users className="w-16 h-16 text-gray-300" />}
              title="Aucun employé"
              description="Aucun employé n'est affecté à cette micro-crèche"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {crecheEmployees.map(emp => (
                <motion.div
                  key={emp.id}
                  className="card hover:shadow-xl transition-all cursor-pointer"
                  onClick={() => navigate(`/app/employes/${emp.id}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${emp.color} flex items-center justify-center text-white font-bold`}>
                      {emp.initials}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#0B1220]">{emp.firstName} {emp.lastName}</h3>
                      <p className="text-sm text-gray-500">{emp.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'children' && (
        <motion.div
          key="children"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {crecheChildren.length === 0 ? (
            <EmptyState
              icon={<Baby className="w-16 h-16 text-gray-300" />}
              title="Aucun enfant"
              description="Aucun enfant n'est inscrit dans cette micro-crèche"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {crecheChildren.map(child => (
                <motion.div
                  key={child.id}
                  className="card hover:shadow-xl transition-all cursor-pointer"
                  onClick={() => navigate(`/app/enfants/${child.id}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white font-bold">
                      {child.initials}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#0B1220]">{child.firstName} {child.lastName}</h3>
                      <p className="text-sm text-gray-500">{child.group}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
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
              description="Aucun document n'a été ajouté pour cette micro-crèche"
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
        prefilledOwnerType="microcreche"
        microCrecheId={id || 'mc-1'}
        uploadedBy={user?.userId || 'unknown'}
      />
    </div>
  )
}
