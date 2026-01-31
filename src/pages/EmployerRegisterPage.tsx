import { motion, AnimatePresence } from 'framer-motion'
import {Baby, Check, Mail, Lock, User, Phone, Building2, MapPin, Clock, FileText, CreditCard, Upload, ArrowLeft, ArrowRight} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PasswordStrengthMeter from '../components/ui/PasswordStrengthMeter'
import toast from 'react-hot-toast'

type WizardStep = 1 | 2 | 3 | 4

export default function EmployerRegisterPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<WizardStep>(1)
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    // Étape 1: Identité employeur
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',

    // Étape 2: Structure
    crecheName: '',
    address: '',
    city: '',
    postalCode: '',
    crecheEmail: '',
    crechePhone: '',
    capacity: '',
    openingHours: '',
    logo: null as File | null,

    // Étape 3: Administratif
    siret: '',
    companyName: '',
    billingPlan: 'monthly' as 'monthly' | 'annual',

    // Étape 4: Confirmation
    acceptCGU: false,
    acceptCGV: false
  })

  const steps = [
    { num: 1, title: 'Identité', icon: User },
    { num: 2, title: 'Structure', icon: Building2 },
    { num: 3, title: 'Administratif', icon: FileText },
    { num: 4, title: 'Confirmation', icon: Check }
  ]

  const validateStep = (step: WizardStep): boolean => {
    switch (step) {
      case 1:
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
          toast.error('Veuillez remplir tous les champs obligatoires')
          return false
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error('Les mots de passe ne correspondent pas')
          return false
        }
        if (formData.password.length < 8) {
          toast.error('Le mot de passe doit contenir au moins 8 caractères')
          return false
        }
        return true

      case 2:
        if (!formData.crecheName || !formData.address || !formData.city || !formData.postalCode) {
          toast.error('Veuillez remplir tous les champs obligatoires')
          return false
        }
        return true

      case 3:
        return true // Tous optionnels

      case 4:
        if (!formData.acceptCGU || !formData.acceptCGV) {
          toast.error('Vous devez accepter les CGU et CGV')
          return false
        }
        return true

      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      // Sauvegarder dans localStorage
      localStorage.setItem('employer_registration_draft', JSON.stringify(formData))
      
      if (currentStep < 4) {
        setCurrentStep((currentStep + 1) as WizardStep)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as WizardStep)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) return

    setIsLoading(true)

    try {
      // Simuler la création
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Nettoyer le brouillon
      localStorage.removeItem('employer_registration_draft')

      toast.success('Compte créé avec succès!')
      navigate('/app')
    } catch (err: any) {
      toast.error('Erreur lors de la création du compte')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData({ ...formData, logo: file })
      toast.success('Logo ajouté')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F8FF] via-white to-[#F5F8FF] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 mb-4 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-12 h-12 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-2xl flex items-center justify-center">
              <Baby className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#0B1220]">PlanningCrèche</span>
          </div>
          <h1 className="text-3xl font-bold text-[#0B1220] mb-2">Créer votre micro-crèche</h1>
          <p className="text-gray-600">Complétez les étapes pour démarrer</p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.num
              const isComplete = currentStep > step.num

              return (
                <div key={step.num} className="flex items-center flex-1">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.1 : 1,
                        backgroundColor: isComplete ? '#10B981' : isActive ? '#1E63FF' : '#E5E7EB'
                      }}
                      className="w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                    >
                      {isComplete ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                      )}
                    </motion.div>
                    <div className="hidden md:block">
                      <div className={`text-sm font-medium ${isActive || isComplete ? 'text-[#0B1220]' : 'text-gray-400'}`}>
                        Étape {step.num}
                      </div>
                      <div className={`text-xs ${isActive || isComplete ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.title}
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="flex-1 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: isComplete ? '100%' : '0%' }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-green-500"
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            {/* Étape 1: Identité */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">Vos informations personnelles</h2>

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
                        placeholder="Marie"
                        className="input-field pl-12"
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
                      placeholder="Dubois"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="marie.dubois@example.com"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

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
                    />
                  </div>
                </div>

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
                    />
                  </div>
                  <PasswordStrengthMeter password={formData.password} />
                </div>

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
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Étape 2: Structure */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">Informations de la micro-crèche</h2>

                <div>
                  <label htmlFor="crecheName" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Nom de la micro-crèche *
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="crecheName"
                      type="text"
                      value={formData.crecheName}
                      onChange={(e) => setFormData({ ...formData, crecheName: e.target.value })}
                      placeholder="Les Petits Loups"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Adresse complète *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="address"
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="12 rue de la République"
                      className="input-field pl-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Code postal *
                    </label>
                    <input
                      id="postalCode"
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="75001"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Ville *
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Paris"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="crecheEmail" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Email de contact
                    </label>
                    <input
                      id="crecheEmail"
                      type="email"
                      value={formData.crecheEmail}
                      onChange={(e) => setFormData({ ...formData, crecheEmail: e.target.value })}
                      placeholder="contact@lespetitsloups.fr"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label htmlFor="crechePhone" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Téléphone de contact
                    </label>
                    <input
                      id="crechePhone"
                      type="tel"
                      value={formData.crechePhone}
                      onChange={(e) => setFormData({ ...formData, crechePhone: e.target.value })}
                      placeholder="01 23 45 67 89"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="capacity" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Capacité d'accueil
                    </label>
                    <input
                      id="capacity"
                      type="number"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="10"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label htmlFor="openingHours" className="block text-sm font-semibold text-[#0B1220] mb-2">
                      Horaires d'ouverture
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        id="openingHours"
                        type="text"
                        value={formData.openingHours}
                        onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                        placeholder="7h30 - 18h30"
                        className="input-field pl-12"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Logo de la micro-crèche
                  </label>
                  <label className="block">
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-[#1E63FF] transition-colors">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600">
                        {formData.logo ? formData.logo.name : 'Cliquez pour importer un logo'}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG jusqu'à 2MB</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Étape 3: Administratif */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">Informations administratives</h2>

                <div>
                  <label htmlFor="companyName" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Raison sociale
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Les Petits Loups SARL"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="siret" className="block text-sm font-semibold text-[#0B1220] mb-2">
                    SIRET
                  </label>
                  <input
                    id="siret"
                    type="text"
                    value={formData.siret}
                    onChange={(e) => setFormData({ ...formData, siret: e.target.value })}
                    placeholder="123 456 789 00012"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B1220] mb-2">
                    Type de facturation
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, billingPlan: 'monthly' })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.billingPlan === 'monthly'
                          ? 'border-[#1E63FF] bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <CreditCard className="w-6 h-6 mx-auto mb-2 text-[#1E63FF]" />
                      <div className="text-sm font-semibold">Mensuel</div>
                      <div className="text-xs text-gray-600 mt-1">49€ / mois</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, billingPlan: 'annual' })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.billingPlan === 'annual'
                          ? 'border-[#1E63FF] bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <CreditCard className="w-6 h-6 mx-auto mb-2 text-[#1E63FF]" />
                      <div className="text-sm font-semibold">Annuel</div>
                      <div className="text-xs text-gray-600 mt-1">490€ / an (-15%)</div>
                      <div className="mt-1">
                        <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                          Recommandé
                        </span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Étape 4: Confirmation */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0B1220] mb-4">Récapitulatif</h2>

                {/* ... keep existing code ... */}
                <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-[#0B1220] mb-2">Identité</h3>
                    <p className="text-sm text-gray-600">{formData.firstName} {formData.lastName}</p>
                    <p className="text-sm text-gray-600">{formData.email}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0B1220] mb-2">Micro-crèche</h3>
                    <p className="text-sm text-gray-600">{formData.crecheName}</p>
                    <p className="text-sm text-gray-600">{formData.address}, {formData.postalCode} {formData.city}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0B1220] mb-2">Facturation</h3>
                    <p className="text-sm text-gray-600">
                      {formData.billingPlan === 'monthly' ? 'Mensuel - 49€/mois' : 'Annuel - 490€/an'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="acceptCGU"
                      checked={formData.acceptCGU}
                      onChange={(e) => setFormData({ ...formData, acceptCGU: e.target.checked })}
                      className="mt-1 w-4 h-4 text-[#1E63FF] border-gray-300 rounded focus:ring-[#1E63FF]"
                    />
                    <label htmlFor="acceptCGU" className="text-sm text-gray-600">
                      J'accepte les{' '}
                      <a href="/cgu" target="_blank" className="text-[#1E63FF] hover:underline">
                        Conditions Générales d'Utilisation
                      </a>
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="acceptCGV"
                      checked={formData.acceptCGV}
                      onChange={(e) => setFormData({ ...formData, acceptCGV: e.target.checked })}
                      className="mt-1 w-4 h-4 text-[#1E63FF] border-gray-300 rounded focus:ring-[#1E63FF]"
                    />
                    <label htmlFor="acceptCGV" className="text-sm text-gray-600">
                      J'accepte les{' '}
                      <a href="/cgv" target="_blank" className="text-[#1E63FF] hover:underline">
                        Conditions Générales de Vente
                      </a>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  currentStep === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-[#1E63FF] hover:bg-blue-50'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                Retour
              </button>

              {currentStep < 4 ? (
                <button
                  onClick={nextStep}
                  className="btn-primary flex items-center gap-2"
                >
                  Continuer
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Création...
                    </span>
                  ) : (
                    'Créer mon compte'
                  )}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Back to login */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6"
        >
          <button
            onClick={() => navigate('/login')}
            className="text-gray-600 hover:text-[#1E63FF] transition-colors"
          >
            ← Retour à la connexion
          </button>
        </motion.div>
      </div>
    </div>
  )
}
