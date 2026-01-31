import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { motion } from 'framer-motion'
import {Building, ArrowRight, Sparkles} from 'lucide-react'

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { microCreches, activeMicroCreche } = useMicroCreche()

  useEffect(() => {
    // Si l'utilisateur a déjà une micro-crèche, rediriger vers le dashboard
    if (activeMicroCreche) {
      navigate('/app')
    }
  }, [activeMicroCreche, navigate])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-12"
      >
        {/* Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-10 h-10 text-white" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-[#0B1220] text-center mb-4">
          Bienvenue ! 🎉
        </h1>
        <p className="text-xl text-gray-600 text-center mb-8">
          Commençons par créer votre première micro-crèche
        </p>

        {/* Description */}
        <div className="bg-[#F5F8FF] rounded-2xl p-6 mb-8">
          <h3 className="font-bold text-[#0B1220] mb-3">Vous allez pouvoir :</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#1E63FF] font-bold">✓</span>
              <span>Gérer les plannings de vos employés</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E63FF] font-bold">✓</span>
              <span>Suivre la présence des enfants</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E63FF] font-bold">✓</span>
              <span>Centraliser tous vos documents</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1E63FF] font-bold">✓</span>
              <span>Collaborer avec votre équipe</span>
            </li>
          </ul>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/app/micro-creches')}
          className="btn-primary w-full text-lg flex items-center justify-center gap-3"
        >
          <Building className="w-6 h-6" />
          Créer ma micro-crèche
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-center text-gray-500 text-sm mt-4">
          Vous pourrez en gérer plusieurs ensuite
        </p>
      </motion.div>
    </div>
  )
}
