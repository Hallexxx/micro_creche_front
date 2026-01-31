import { motion, AnimatePresence } from 'framer-motion'
import {Baby, Lock, Mail, Phone, User, Check, AlertCircle, Building2} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { invitationService, type Invitation } from '../services/invitationService'
import PasswordStrengthMeter from '../components/ui/PasswordStrengthMeter'
import toast from 'react-hot-toast'

export default function EmployeeJoinPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || 'demo-token-123'

  const [step, setStep] = useState<'verifying' | 'form' | 'success' | 'error'>('verifying')
  const [invitation, setInvitation] = useState<Invitation | null>(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptCGU: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    verifyInvitation()
  }, [token])

  const verifyInvitation = async () => {
    try {
      const inv = await invitationService.verifyToken(token)
      if (inv) {
        setInvitation(inv)
        setStep('form')
        if (inv.firstName) setFormData(prev => ({ ...prev, firstName: inv.firstName || '' }))
        if (inv.lastName) setFormData(prev => ({ ...prev, lastName: inv.lastName || '' }))
      } else {
        setStep('error')
      }
    } catch (err) {
      setStep('error')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validations
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }

    if (formData.password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères')
      return
    }

    if (!formData.acceptCGU) {
      setError('Vous devez accepter les CGU')
      return
    }

    setIsLoading(true)

    try {
      const result = await invitationService.acceptInvitation(token, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        password: formData.password
      })

      if (result.success) {
        setStep('success')
        toast.success('Compte créé avec succès!')
        setTimeout(() => navigate('/login'), 2000)
      } else {
        setError(result.message || 'Erreur lors de la création du compte')
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création du compte')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F8FF] via-white to-[#F5F8FF] flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {step === 'verifying' && (
          <motion.div
            key="verifying"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-[#1E63FF] rounded-full mx-auto mb-4 flex items-center justify-center">
              <Baby className="w-8 h-8 text-white animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold text-[#0B1220] mb-2">Vérification...</h2>
            <p className="text-gray-600">Vérification de votre invitation</p>
          </motion.div>
        )}

        {step === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md w-full"
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-2">Invitation invalide</h2>
              <p className="text-gray-600 mb-6">
                Cette invitation a expiré ou n'est plus valide.
              </p>
              <button
                onClick={() => navigate('/login')}
                className="btn-primary w-full"
              >
                Retour à la connexion
              </button>
            </div>
          </motion.div>
        )}

        {step === 'form' && invitation && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-2xl"
          >
            {/* Header avec info micro-crèche */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mb-6"
            >
              <div className="flex items-center gap-4">
                {invitation.microCrecheLogo ? (
                  <img
                    src={invitation.microCrecheLogo}
                    alt={invitation.microCrecheName}
                    className="w-16 h-16 rounded-2xl object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-2xl flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Vous êtes invité(e) à rejoindre</p>
                  <h2 className="text-2xl font-bold text-[#0B1220]">{invitation.microCrecheName}</h2>
                  <p className="text-sm text-[#1E63FF] font-medium mt-1">{invitation.role}</p>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
            >
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-[#0B1220] mb-2">Créer votre compte</h1>
                <p className="text-gray-600">Complétez vos informations pour accéder à votre espace</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-800">{error}</p>
                  </motion.div>
                )}

                {/* Email (readonly) */}
                <div>
                  <label className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={invitation.email}
                      readOnly
                      className="input-field pl-12 bg-gray-50"
                    />
                  </div>
                </div>

                {/* Nom/Prénom */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Prénom *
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
                      Nom *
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

                {/* Téléphone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Téléphone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="06 12 34 56 78"
                      className="input-field pl-12"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Mot de passe */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Mot de passe *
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
                  <PasswordStrengthMeter password={formData.password} />
                </div>

                {/* Confirmation mot de passe */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Confirmer le mot de passe *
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

                {/* CGU */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="acceptCGU"
                    checked={formData.acceptCGU}
                    onChange={(e) => setFormData({ ...formData, acceptCGU: e.target.checked })}
                    className="mt-1 w-4 h-4 text-[#1E63FF] border-gray-300 rounded focus:ring-[#1E63FF]"
                    disabled={isLoading}
                  />
                  <label htmlFor="acceptCGU" className="text-sm text-gray-600">
                    J'accepte les{' '}
                    <a href="/cgu" target="_blank" className="text-[#1E63FF] hover:underline">
                      Conditions Générales d'Utilisation
                    </a>
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Création en cours...
                    </span>
                  ) : (
                    'Rejoindre la micro-crèche'
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-md w-full"
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center"
              >
                <Check className="w-10 h-10 text-green-600" />
              </motion.div>
              <h2 className="text-3xl font-bold text-[#0B1220] mb-2">Compte créé !</h2>
              <p className="text-gray-600 mb-6">
                Votre compte a été créé avec succès. Vous allez être redirigé vers la page de connexion.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#1E63FF]"></div>
                <span>Redirection...</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
