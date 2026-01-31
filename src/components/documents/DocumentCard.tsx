import { motion } from 'framer-motion'
import {FileText, Download, Edit2, Trash2, File, FileSpreadsheet, Image as ImageIcon, Video} from 'lucide-react'
import { Document } from '../../services/documentsService'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface DocumentCardProps {
  document: Document
  onDownload?: (doc: Document) => void
  onEdit?: (doc: Document) => void
  onDelete?: (doc: Document) => void
  showActions?: boolean
}

const getDocumentIcon = (type: string, mimeType: string) => {
  if (mimeType.includes('image')) return <ImageIcon className="w-6 h-6" />
  if (mimeType.includes('video')) return <Video className="w-6 h-6" />
  if (mimeType.includes('spreadsheet') || mimeType.includes('excel')) return <FileSpreadsheet className="w-6 h-6" />
  
  switch (type) {
    case 'fiche_paie': return <FileText className="w-6 h-6" />
    case 'contrat': return <FileText className="w-6 h-6" />
    case 'certificat': return <File className="w-6 h-6" />
    default: return <File className="w-6 h-6" />
  }
}

const getTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    fiche_paie: 'Fiche de paie',
    contrat: 'Contrat',
    avenant: 'Avenant',
    certificat: 'Certificat',
    facture: 'Facture',
    autre: 'Autre'
  }
  return labels[type] || type
}

const getTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    fiche_paie: 'bg-blue-100 text-blue-700',
    contrat: 'bg-purple-100 text-purple-700',
    avenant: 'bg-yellow-100 text-yellow-700',
    certificat: 'bg-green-100 text-green-700',
    facture: 'bg-red-100 text-red-700',
    autre: 'bg-gray-100 text-gray-700'
  }
  return colors[type] || colors.autre
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function DocumentCard({ document, onDownload, onEdit, onDelete, showActions = true }: DocumentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card group hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getTypeColor(document.type)}`}>
          {getDocumentIcon(document.type, document.mimeType)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-[#0B1220] mb-1 truncate">
            {document.title}
          </h3>
          
          <div className="flex flex-wrap gap-2 mb-2">
            <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getTypeColor(document.type)}`}>
              {getTypeLabel(document.type)}
            </span>
            {document.tags.map(tag => (
              <span key={tag} className="px-2 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-600">
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span>{format(new Date(document.date), 'dd MMM yyyy', { locale: fr })}</span>
            <span>•</span>
            <span>{formatFileSize(document.fileSize)}</span>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex gap-2">
              {onDownload && (
                <button
                  onClick={() => onDownload(document)}
                  className="btn-secondary text-sm flex-1 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Télécharger
                </button>
              )}
              {onEdit && (
                <button
                  onClick={() => onEdit(document)}
                  className="p-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(document)}
                  className="p-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
