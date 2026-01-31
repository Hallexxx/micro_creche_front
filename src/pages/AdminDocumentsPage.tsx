import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {Upload, FileText, Trash2, Search, Filter, Download, Calendar, User as UserIcon} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { lumi } from '../lib/lumi'
import { users } from '../data/mockData'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Payslip {
  _id: string
  userId: string
  month: number
  year: number
  fileName: string
  fileUrl: string
  fileSize?: number
  uploadedBy: string
  createdAt: string
}

export default function AdminDocumentsPage() {
  const { user, userProfile } = useAuth()
  const [payslips, setPayslips] = useState<Payslip[]>([])
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadData, setUploadData] = useState({
    userId: '',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    file: null as File | null
  })

  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

  useEffect(() => {
    fetchPayslips()
  }, [])

  const fetchPayslips = async () => {
    setLoading(true)
    try {
      const { list } = await lumi.entities.payslips.list({
        sort: { createdAt: -1 }
      })
      setPayslips(list)
    } catch (error) {
      console.error('Erreur lors du chargement des fiches:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadData.file || !uploadData.userId) return

    setUploading(true)
    try {
      // Upload file to Lumi storage
      const results = await lumi.tools.file.upload([uploadData.file])
      
      if (results[0].fileUrl) {
        // Create payslip record in database
        await lumi.entities.payslips.create({
          userId: uploadData.userId,
          month: uploadData.month,
          year: uploadData.year,
          fileName: uploadData.file.name,
          fileUrl: results[0].fileUrl,
          fileSize: uploadData.file.size,
          uploadedBy: user?.userId || 'unknown'
        })

        // Refresh list
        await fetchPayslips()
        
        // Reset form
        setShowUploadModal(false)
        setUploadData({
          userId: '',
          month: new Date().getMonth() + 1,
          year: new Date().getFullYear(),
          file: null
        })
      } else {
        console.error('Erreur upload:', results[0].uploadError)
      }
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string, fileUrl: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette fiche de paie ?')) return

    try {
      // Delete file from storage
      await lumi.tools.file.delete([fileUrl])
      
      // Delete record from database
      await lumi.entities.payslips.delete(id)
      
      // Refresh list
      await fetchPayslips()
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
    }
  }

  const filteredPayslips = payslips.filter(p => {
    const matchesEmployee = selectedEmployee === 'all' || p.userId === selectedEmployee
    const user = users.find(u => u.id === p.userId)
    const matchesSearch = searchQuery === '' || 
      user?.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user?.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      monthNames[p.month - 1].toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesEmployee && matchesSearch
  })

  if (userProfile?.role !== 'ADMIN') {
    return (
      <div className="card text-center py-12">
        <h2 className="text-xl font-bold text-[#0B1220] mb-2">Accès refusé</h2>
        <p className="text-gray-500">Seuls les administrateurs peuvent accéder à cette page.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220] mb-1">Gestion des documents</h1>
          <p className="text-gray-500">Gérez les fiches de paie des employés</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Ajouter une fiche
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par employé ou mois..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent appearance-none bg-white"
            >
              <option value="all">Tous les employés</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>
                  {user.firstName} {user.lastName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm mb-1">Total des fiches</p>
              <p className="text-3xl font-bold">{payslips.length}</p>
            </div>
            <FileText className="w-12 h-12 text-white/30" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card bg-[#F5F8FF]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm mb-1">Employés couverts</p>
              <p className="text-3xl font-bold text-[#0B1220]">
                {new Set(payslips.map(p => p.userId)).size}
              </p>
            </div>
            <UserIcon className="w-12 h-12 text-[#1E63FF]/20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card bg-[#F5F8FF]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm mb-1">Ce mois-ci</p>
              <p className="text-3xl font-bold text-[#0B1220]">
                {payslips.filter(p => p.month === new Date().getMonth() + 1 && p.year === new Date().getFullYear()).length}
              </p>
            </div>
            <Calendar className="w-12 h-12 text-[#1E63FF]/20" />
          </div>
        </motion.div>
      </div>

      {/* Documents List */}
      {loading ? (
        <div className="card text-center py-12">
          <div className="animate-spin w-12 h-12 border-4 border-[#1E63FF] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement...</p>
        </div>
      ) : filteredPayslips.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card text-center py-12"
        >
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[#0B1220] mb-2">Aucun document</h3>
          <p className="text-gray-500 mb-6">
            {searchQuery || selectedEmployee !== 'all' 
              ? 'Aucun résultat ne correspond à vos filtres'
              : 'Commencez par ajouter des fiches de paie'}
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPayslips.map((payslip, index) => {
            const user = users.find(u => u.id === payslip.userId)
            return (
              <motion.div
                key={payslip._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card group hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${user?.color} rounded-xl flex items-center justify-center shrink-0 text-white font-bold`}>
                    {user?.firstName[0]}{user?.lastName[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[#0B1220] mb-1">
                      {user?.firstName} {user?.lastName}
                    </h3>
                    <p className="text-sm text-gray-500 mb-1">
                      {monthNames[payslip.month - 1]} {payslip.year}
                    </p>
                    <p className="text-xs text-gray-400 mb-3">
                      {payslip.fileSize ? `${(payslip.fileSize / 1024).toFixed(0)} KB` : ''}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.open(payslip.fileUrl, '_blank')}
                        className="btn-secondary text-sm flex-1 flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Télécharger
                      </button>
                      <button
                        onClick={() => handleDelete(payslip._id, payslip.fileUrl)}
                        className="p-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-[#0B1220] mb-6">Ajouter une fiche de paie</h2>
              
              <form onSubmit={handleFileUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Employé
                  </label>
                  <select
                    value={uploadData.userId}
                    onChange={(e) => setUploadData({ ...uploadData, userId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner un employé</option>
                    {users.map(user => (
                      <option key={user.id} value={user.id}>
                        {user.firstName} {user.lastName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0B1220] mb-2">
                      Mois
                    </label>
                    <select
                      value={uploadData.month}
                      onChange={(e) => setUploadData({ ...uploadData, month: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                      required
                    >
                      {monthNames.map((month, index) => (
                        <option key={index} value={index + 1}>{month}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0B1220] mb-2">
                      Année
                    </label>
                    <input
                      type="number"
                      value={uploadData.year}
                      onChange={(e) => setUploadData({ ...uploadData, year: Number(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0B1220] mb-2">
                    Fichier PDF
                  </label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setUploadData({ ...uploadData, file: e.target.files?.[0] || null })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="btn-secondary flex-1"
                    disabled={uploading}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                    disabled={uploading}
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                        Upload...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        Uploader
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
