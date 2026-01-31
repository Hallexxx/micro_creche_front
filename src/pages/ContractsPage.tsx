import { motion } from 'framer-motion'
import {FileText, Filter, Plus, Search} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { contractsService, type Contract } from '../services/contractsService'
import StatusBadge from '../components/ui/StatusBadge'
import EmptyState from '../components/ui/EmptyState'
import LoadingSpinner from '../components/ui/LoadingSpinner'

export default function ContractsPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { activeMicroCreche } = useMicroCreche()
  
  const [contracts, setContracts] = useState<Contract[]>([])
  const [filteredContracts, setFilteredContracts] = useState<Contract[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | Contract['status']>('all')

  useEffect(() => {
    loadContracts()
  }, [activeMicroCreche])

  useEffect(() => {
    filterContracts()
  }, [contracts, searchQuery, statusFilter])

  const loadContracts = async () => {
    if (!activeMicroCreche) return

    setIsLoading(true)
    try {
      const data = await contractsService.list({
        microCrecheId: activeMicroCreche.id
      })
      setContracts(data)
    } catch (error) {
      console.error('Error loading contracts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterContracts = () => {
    let filtered = contracts

    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.status === statusFilter)
    }

    if (searchQuery) {
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.employeeName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredContracts(filtered)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Contrats</h1>
          <p className="text-gray-600 mt-1">Gérez les contrats et signatures électroniques</p>
        </div>
        {user?.role === 'ADMIN' && (
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Nouveau contrat
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un contrat..."
                className="input-field pl-12"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="input-field"
            >
              <option value="all">Tous les statuts</option>
              <option value="draft">Brouillon</option>
              <option value="sent">Envoyé</option>
              <option value="viewed">Consulté</option>
              <option value="signed">Signé</option>
              <option value="rejected">Refusé</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contracts List */}
      {filteredContracts.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Aucun contrat"
          description={searchQuery || statusFilter !== 'all' 
            ? "Aucun contrat ne correspond à vos critères"
            : "Commencez par créer votre premier contrat"
          }
        />
      ) : (
        <div className="grid gap-4">
          {filteredContracts.map((contract, index) => (
            <motion.div
              key={contract.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(`/app/contracts/${contract.id}`)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-[#1E63FF] cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-[#1E63FF]" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-[#0B1220] mb-1">{contract.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>{contract.type}</span>
                      <span>•</span>
                      <span>{contract.employeeName}</span>
                      <span>•</span>
                      <span>Créé le {new Date(contract.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>

                    {/* Signataires */}
                    <div className="flex items-center gap-2 mt-3">
                      {contract.signatories.map(sig => (
                        <div
                          key={sig.id}
                          className="flex items-center gap-1.5 text-xs"
                        >
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            sig.status === 'signed' ? 'bg-green-100' : 'bg-gray-100'
                          }`}>
                            {sig.name.charAt(0).toUpperCase()}
                          </div>
                          <span className={sig.status === 'signed' ? 'text-green-700' : 'text-gray-600'}>
                            {sig.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <StatusBadge status={contract.status} />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
