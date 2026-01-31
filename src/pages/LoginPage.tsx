import { motion } from 'framer-motion'
import {Mail, Lock, Baby, AlertCircle, Building2, User} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      await signIn(email, password)
      toast.success('Connexion réussie!')
      navigate('/app')
    } catch (err: any) {
      console.error('Login error:', err)
      setError(err.message || 'Email ou mot de passe incorrect')
      toast.error('Échec de la connexion')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F8FF] via-white to-[#F5F8FF] flex items-center justify-center p-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-4 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-2xl flex items-center justify-center">
              <Baby className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#0B1220]">PlanningCrèche</span>
          </motion.div>
          <h1 className="text-3xl font-bold text-[#0B1220] mb-2">Bienvenue</h1>
          <p className="text-gray-600">Choisissez votre profil pour continuer</p>
        </div>

        {/* Form Card */}
        {/* Segmentation Employeur/Employé */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 gap-4 mb-6"
        >
          <button
            onClick={() => navigate('/auth/employer/register')}
            className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:border-[#1E63FF] transition-all group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-[#1E63FF] transition-colors">
              <Building2 className="w-6 h-6 text-[#1E63FF] group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-[#0B1220] mb-1">Employeur</h3>
            <p className="text-sm text-gray-600">Gérez votre micro-crèche</p>
          </button>

          <button
            onClick={() => navigate('/auth/employee/join?token=demo-token-123')}
            className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 hover:border-[#1E63FF] transition-all group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:bg-green-600 transition-colors">
              <User className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-[#0B1220] mb-1">Employé</h3>
            <p className="text-sm text-gray-600">Accédez à votre espace</p>
          </button>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#0B1220] mb-2">
                Adresse email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  className="input-field pl-12"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-[#0B1220] mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-12"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-[#1E63FF] hover:text-[#6EA8FF] font-medium transition-colors"
                disabled={isLoading}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary w-full relative"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Connexion...
                </span>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800 font-medium mb-2">Comptes de test :</p>
            <div className="text-xs text-blue-700 space-y-1">
              <p>• Admin: admin@creche.fr / admin123</p>
              <p>• Employé: employe@creche.fr / employe123</p>
            </div>
          </div>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-6"
        >
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-[#1E63FF] transition-colors"
            disabled={isLoading}
          >
            ← Retour à l'accueil
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
