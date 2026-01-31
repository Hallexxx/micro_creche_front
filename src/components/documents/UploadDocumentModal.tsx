import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {X, Upload, FileText, ChevronRight, Check} from 'lucide-react'
import { Document, documentsService } from '../../services/documentsService'

interface UploadDocumentModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  prefilledOwnerId?: string
  prefilledOwnerType?: 'employee' | 'child' | 'microcreche' | 'me' | 'global'
  microCrecheId: string
  uploadedBy: string
}

export default function UploadDocumentModal({
  isOpen,
  onClose,
  onSuccess,
  prefilledOwnerId,
  prefilledOwnerType,
  microCrecheId,
  uploadedBy
}: UploadDocumentModalProps) {
  const [step, setStep] = useState(1)
  const [uploading, setUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'autre' as Document['type'],
    tags: '',
    date: new Date().toISOString().split('T')[0],
    ownerType: prefilledOwnerType || ('global' as Document['ownerType']),
    ownerId: prefilledOwnerId || '',
    visibility: 'admin' as Document['visibility']
  })

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile)
    if (!formData.title) {
      setFormData(prev => ({ ...prev, title: selectedFile.name }))
    }
  }

  const handleSubmit = async () => {
    if (!file) return

    setUploading(true)
    try {
      await documentsService.uploadDocument(file, {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        microCrecheId,
        uploadedBy
      })
      
      onSuccess()
      handleClose()
    } catch (error) {
      console.error('Erreur upload:', error)
      alert('Erreur lors de l\'upload')
    } finally {
      setUploading(false)
    }
  }

  const handleClose = () => {
    setStep(1)
    setFile(null)
    setFormData({
      title: '',
      type: 'autre',
      tags: '',
      date: new Date().toISOString().split('T')[0],
      ownerType: prefilledOwnerType || 'global',
      ownerId: prefilledOwnerId || '',
      visibility: 'admin'
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1220]">Ajouter un document</h2>
              <p className="text-gray-500 text-sm mt-1">Étape {step} sur 3</p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all ${
                  i <= step ? 'bg-[#1E63FF]' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Step 1: File Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <div
                className={`
                  border-2 border-dashed rounded-2xl p-12 text-center transition-colors
                  ${dragActive ? 'border-[#1E63FF] bg-[#F5F8FF]' : 'border-gray-300'}
                  ${file ? 'bg-green-50 border-green-300' : ''}
                `}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {file ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-[#0B1220]">{file.name}</p>
                      <p className="text-sm text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <button
                      onClick={() => setFile(null)}
                      className="text-sm text-[#1E63FF] hover:underline"
                    >
                      Choisir un autre fichier
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-medium text-[#0B1220] mb-2">
                      Glissez-déposez votre fichier ici
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      ou
                    </p>
                    <label className="btn-primary inline-flex items-center gap-2 cursor-pointer">
                      <FileText className="w-5 h-5" />
                      Parcourir
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
                      />
                    </label>
                    <p className="text-xs text-gray-400 mt-4">
                      PDF, DOC, DOCX, XLS, XLSX, PNG, JPG (max 10 MB)
                    </p>
                  </>
                )}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!file}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Suivant
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Step 2: Metadata */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0B1220] mb-2">
                  Titre du document
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  placeholder="Ex: Fiche de paie Janvier 2025"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Type de document
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Document['type'] })}
                    className="input-field"
                  >
                    <option value="fiche_paie">Fiche de paie</option>
                    <option value="contrat">Contrat</option>
                    <option value="avenant">Avenant</option>
                    <option value="certificat">Certificat</option>
                    <option value="facture">Facture</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0B1220] mb-2">
                  Tags (séparés par des virgules)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="input-field"
                  placeholder="Ex: paie, 2025, urgent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Associé à
                  </label>
                  <select
                    value={formData.ownerType}
                    onChange={(e) => setFormData({ ...formData, ownerType: e.target.value as Document['ownerType'] })}
                    className="input-field"
                    disabled={!!prefilledOwnerType}
                  >
                    <option value="global">Document général</option>
                    <option value="employee">Employé</option>
                    <option value="child">Enfant</option>
                    <option value="microcreche">Micro-crèche</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Visibilité
                  </label>
                  <select
                    value={formData.visibility}
                    onChange={(e) => setFormData({ ...formData, visibility: e.target.value as Document['visibility'] })}
                    className="input-field"
                  >
                    <option value="admin">Admin uniquement</option>
                    <option value="employee">Employé concerné</option>
                    <option value="parents">Parents</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Retour
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  Suivant
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Summary */}
          {step === 3 && file && (
            <div className="space-y-6">
              <div className="card bg-[#F5F8FF]">
                <h3 className="font-bold text-[#0B1220] mb-4">Résumé</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fichier :</span>
                    <span className="font-medium text-[#0B1220]">{file.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Titre :</span>
                    <span className="font-medium text-[#0B1220]">{formData.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type :</span>
                    <span className="font-medium text-[#0B1220]">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date :</span>
                    <span className="font-medium text-[#0B1220]">{formData.date}</span>
                  </div>
                  {formData.tags && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tags :</span>
                      <span className="font-medium text-[#0B1220]">{formData.tags}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Visibilité :</span>
                    <span className="font-medium text-[#0B1220]">{formData.visibility}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="btn-secondary flex-1"
                  disabled={uploading}
                >
                  Retour
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                  disabled={uploading}
                >
                  {uploading ? (
                    <>
                      <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                      Upload en cours...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Confirmer l'upload
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
