import { motion } from 'framer-motion'
import {Calendar, Users, Baby, Shield, Clock, CheckCircle, ArrowRight} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Calendar,
      title: 'Planning simplifié',
      description: 'Gérez les plannings employés et enfants en un seul endroit'
    },
    {
      icon: Users,
      title: 'Gestion d\'équipe',
      description: 'Organisez vos employés et leurs shifts en toute simplicité'
    },
    {
      icon: Baby,
      title: 'Suivi enfants',
      description: 'Suivez la présence et les groupes de chaque enfant'
    },
    {
      icon: Shield,
      title: 'Sécurisé',
      description: 'Accès contrôlé par rôle et données protégées'
    },
    {
      icon: Clock,
      title: 'Temps réel',
      description: 'Mises à jour instantanées pour toute l\'équipe'
    },
    {
      icon: CheckCircle,
      title: 'Facile à utiliser',
      description: 'Interface intuitive pour tous les utilisateurs'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-2xl flex items-center justify-center">
              <Baby className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0B1220]">PlanningCrèche</span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="btn-primary"
          >
            Se connecter
          </button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold text-[#0B1220] mb-6 leading-tight">
              Gérez votre micro-crèche
              <br />
              <span className="text-[#1E63FF]">en toute sérénité</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
          >
            La solution complète pour gérer les plannings de vos employés et enfants.
            Simple, moderne et sécurisée.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={() => navigate('/login')}
              className="btn-primary flex items-center gap-2 text-lg"
            >
              Commencer maintenant
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary text-lg">
              En savoir plus
            </button>
          </motion.div>
        </div>

        {/* Hero Image/Illustration */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="bg-gradient-to-br from-[#F5F8FF] to-white rounded-3xl p-8 border border-gray-100 shadow-2xl">
            <div className="aspect-video bg-white rounded-2xl shadow-inner flex items-center justify-center">
              <div className="text-center">
                <Calendar className="w-24 h-24 text-[#1E63FF] mx-auto mb-4 opacity-20" />
                <p className="text-gray-400 font-medium">Aperçu du planning</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-[#F5F8FF] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1220] mb-4">
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-xl text-gray-600">
              Une solution complète pour la gestion quotidienne de votre micro-crèche
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover glow-blue"
              >
                <div className="w-14 h-14 bg-[#F5F8FF] rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-[#1E63FF]" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1220] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-3xl p-12 lg:p-16 text-white shadow-2xl"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prêt à simplifier votre gestion ?
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Rejoignez les micro-crèches qui nous font confiance
            </p>
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-[#1E63FF] px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Commencer gratuitement
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1220] text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-xl flex items-center justify-center">
                  <Baby className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">PlanningCrèche</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                La solution complète pour gérer les plannings de vos employés et enfants.
              </p>
            </div>

            {/* Liens */}
            <div>
              <h3 className="font-bold mb-4">Légal</h3>
              <ul className="space-y-2">
                <li><a href="/cgu" className="text-gray-400 hover:text-white transition-colors">CGU</a></li>
                <li><a href="/cgv" className="text-gray-400 hover:text-white transition-colors">CGV</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Produit</h3>
              <ul className="space-y-2">
                <li><a href="/tarifs" className="text-gray-400 hover:text-white transition-colors">Tarifs</a></li>
                <li><a href="mailto:contact@planningcreche.fr" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© {new Date().getFullYear()} PlanningCrèche. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
