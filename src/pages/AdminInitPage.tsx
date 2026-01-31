import { useState } from 'react'
import { motion } from 'framer-motion'
import {Database, CheckCircle, AlertCircle, Loader} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { initializeDatabase } from '../utils/initDatabase'

export default function AdminInitPage() {
  const { isAdmin } = useAuth()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<any>(null)

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="card text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#0B1220] mb-2">Accès refusé</h2>
          <p className="text-gray-600">Seuls les administrateurs peuvent accéder à cette page.</p>
        </div>
      </div>
    )
  }

  const handleInitialize = async () => {
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const data = await initializeDatabase()
      setResult(data)
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-[#1E63FF]/10 rounded-2xl flex items-center justify-center">
            <Database className="w-7 h-7 text-[#1E63FF]" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#0B1220]">Initialisation de la base de données</h1>
            <p className="text-gray-600">Créer des données d'exemple pour commencer</p>
          </div>
        </div>

        <div className="bg-[#F5F8FF] rounded-2xl p-6 mb-6">
          <h3 className="font-bold text-[#0B1220] mb-3">Cette action va créer :</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              2 groupes (Bébés, Moyens/Grands)
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              4 employés avec différents rôles
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              5 enfants répartis dans les groupes
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Événements de planning pour la semaine en cours
            </li>
          </ul>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-amber-900 font-medium mb-1">Attention</p>
              <p className="text-sm text-amber-800">
                Cette action est uniquement à des fins de démonstration. En production, vous devriez importer vos vraies données.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleInitialize}
          disabled={loading || success}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading && <Loader className="w-5 h-5 animate-spin" />}
          {success && <CheckCircle className="w-5 h-5" />}
          {loading ? 'Initialisation en cours...' : success ? 'Base de données initialisée !' : 'Initialiser la base de données'}
        </button>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-red-50 border border-red-200 rounded-2xl"
          >
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <p className="text-sm font-medium text-red-900 mb-1">Erreur</p>
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {success && result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-6 bg-green-50 border border-green-200 rounded-2xl"
          >
            <div className="flex gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
              <div>
                <p className="font-bold text-green-900 mb-1">Succès !</p>
                <p className="text-sm text-green-800">La base de données a été initialisée avec succès.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Groupes créés</p>
                <p className="text-2xl font-bold text-[#0B1220]">{result.groups?.length || 0}</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Employés créés</p>
                <p className="text-2xl font-bold text-[#0B1220]">{result.employees?.length || 0}</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Enfants créés</p>
                <p className="text-2xl font-bold text-[#0B1220]">{result.children?.length || 0}</p>
              </div>
              <div className="bg-white rounded-xl p-4">
                <p className="text-sm text-gray-600 mb-1">Événements créés</p>
                <p className="text-2xl font-bold text-[#0B1220]">{result.eventsCount || 0}</p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
