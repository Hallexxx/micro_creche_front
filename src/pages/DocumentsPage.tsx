import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {Plus, Search, Filter, Grid, List, Download, FileText, Loader} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { Document, documentsService } from '../services/documentsService'
import DocumentCard from '../components/documents/DocumentCard'
import UploadDocumentModal from '../components/documents/UploadDocumentModal'
import Tabs from '../components/ui/Tabs'
import EmptyState from '../components/ui/EmptyState'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import ConfirmDialog from '../components/ui/ConfirmDialog'

export default function DocumentsPage() {
  const { user, userProfile } = useAuth()
  const { activeMicroCreche } = useMicroCreche()
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [deleteConfirm, setDeleteConfirm] = useState<Document | null>(null)

  const isAdmin = userProfile?.role === 'ADMIN'

  useEffect(() => {
    loadDocuments()
  }, [activeMicroCreche, activeTab, searchQuery, typeFilter])

  const loadDocuments = async () => {
    setLoading(true)
    try {
      const filters: any = {
        microCrecheId: activeMicroCreche?.id || 'mc-1',
        search: searchQuery,
        type: typeFilter
      }

      if (activeTab === 'employee') filters.ownerType = 'employee'
      if (activeTab === 'child') filters.ownerType = 'child'
      if (activeTab === 'microcreche') filters.ownerType = 'microcreche'
      if (activeTab === 'me' && user) filters.ownerId = user.userId

      const docs = await documentsService.listDocuments(filters)
      setDocuments(docs)
    } catch (error) {
      console.error('Erreur chargement documents:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = (doc: Document) => {
    window.open(doc.fileUrl, '_blank')
  }

  const handleDelete = async (doc: Document) => {
    try {
      await documentsService.deleteDocument(doc.id)
      await loadDocuments()
      setDeleteConfirm(null)
    } catch (error) {
      console.error('Erreur suppression:', error)
    }
  }

  const tabs = [
    { id: 'all', label: 'Tous', count: documents.length },
    { id: 'employee', label: 'Employés' },
    { id: 'child', label: 'Enfants' },
    { id: 'microcreche', label: 'Micro-crèche' },
    { id: 'me', label: 'Mes documents' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220] mb-1">Documents</h1>
          <p className="text-gray-500">Gérez tous vos documents au même endroit</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Ajouter un document
          </button>
        )}
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} variant="pills" />
      </motion.div>

      {/* Filters & View Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search */}
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent appearance-none bg-white min-w-[200px]"
            >
              <option value="all">Tous les types</option>
              <option value="fiche_paie">Fiche de paie</option>
              <option value="contrat">Contrat</option>
              <option value="avenant">Avenant</option>
              <option value="certificat">Certificat</option>
              <option value="facture">Facture</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Documents List */}
      {loading ? (
        <LoadingSpinner />
      ) : documents.length === 0 ? (
        <EmptyState
          icon={<FileText className="w-16 h-16 text-gray-300" />}
          title="Aucun document"
          description={
            searchQuery || typeFilter !== 'all'
              ? 'Aucun résultat ne correspond à vos filtres'
              : 'Commencez par ajouter des documents'
          }
          action={
            isAdmin ? {
              label: 'Ajouter un document',
              onClick: () => setShowUploadModal(true)
            } : undefined
          }
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'space-y-4'
          }
        >
          {documents.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <DocumentCard
                document={doc}
                onDownload={handleDownload}
                onDelete={isAdmin ? (doc) => setDeleteConfirm(doc) : undefined}
                showActions={true}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Upload Modal */}
      <UploadDocumentModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onSuccess={loadDocuments}
        microCrecheId={activeMicroCreche?.id || 'mc-1'}
        uploadedBy={user?.userId || 'unknown'}
      />

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <ConfirmDialog
          isOpen={true}
          title="Supprimer le document"
          message={`Êtes-vous sûr de vouloir supprimer "${deleteConfirm.title}" ? Cette action est irréversible.`}
          confirmLabel="Supprimer"
          onConfirm={() => handleDelete(deleteConfirm)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  )
}
