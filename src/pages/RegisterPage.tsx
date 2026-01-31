import { motion } from 'framer-motion'
import {Mail, Lock, Baby, User, AlertCircle, Building2} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { lumi } from '../lib/lumi'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    role: 'EMPLOYE' as 'ADMIN' | 'EMPLOYE',
    microcrecheId: 'creche-001'
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setIsLoading(true)

    try {
      // 1. Créer le compte utilisateur avec lumi.auth
      const authResult = await lumi.auth.signUp({
        email: formData.email,
        password: formData.password
      })

      console.log('Auth result:', authResult)

      // 2. Créer le profil utilisateur dans la collection user_profiles
      const now = new Date().toISOString()
      await lumi.entities.user_profiles.create({
        userId: authResult.user.userId,
        role: formData.role,
        microcrecheId: formData.microcrecheId,
        creator: authResult.user.userId,
        createdAt: now,
        updatedAt: now
      })

      // 3. Créer l'employé dans la collection employees
      await lumi.entities.employees.create({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: '',
        role: formData.role,
        position: formData.role === 'ADMIN' ? 'Directeur/Directrice' : 'Éducateur/Éducatrice',
        contractType: 'CDI',
        startDate: now,
        address: '',
        microcrecheId: formData.microcrecheId,
        color: formData.role === 'ADMIN' ? '#1E63FF' : '#6EA8FF',
        creator: authResult.user.userId,
        createdAt: now,
        updatedAt: now
      })

      toast.success('Compte créé avec succès!')
      navigate('/login')
    } catch (err: any) {
      console.error('Register error:', err)
      setError(err.message || 'Erreur lors de la création du compte')
      toast.error('Échec de la création du compte')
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
        className="w-full max-w-2xl"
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
          <h1 className="text-3xl font-bold text-[#0B1220] mb-2">Créer un compte</h1>
          <p className="text-gray-600">Rejoignez votre micro-crèche</p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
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

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-[#0B1220] mb-2">
                  Prénom
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Jean"
                    className="input-field pl-12"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-[#0B1220] mb-2">
                  Nom
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Dupont"
                  className="input-field"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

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
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="vous@exemple.com"
                  className="input-field pl-12"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-[#0B1220] mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="input-field pl-12"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#0B1220] mb-2">
                  Confirmer
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="input-field pl-12"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-[#0B1220] mb-2">
                Rôle
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'EMPLOYE' })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.role === 'EMPLOYE'
                      ? 'border-[#1E63FF] bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={isLoading}
                >
                  <User className="w-6 h-6 mx-auto mb-2 text-[#1E63FF]" />
                  <div className="text-sm font-semibold">Employé</div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'ADMIN' })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.role === 'ADMIN'
                      ? 'border-[#1E63FF] bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  disabled={isLoading}
                >
                  <Building2 className="w-6 h-6 mx-auto mb-2 text-[#1E63FF]" />
                  <div className="text-sm font-semibold">Administrateur</div>
                </button>
              </div>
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
                  Création...
                </span>
              ) : (
                'Créer mon compte'
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Vous avez déjà un compte ?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-[#1E63FF] hover:text-[#6EA8FF] font-medium transition-colors"
                disabled={isLoading}
              >
                Se connecter
              </button>
            </p>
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
