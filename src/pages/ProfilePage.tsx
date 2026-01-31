import { useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useMicroCreche } from '../contexts/MicroCrecheContext'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {User, Mail, Phone, MapPin, Briefcase, Calendar, FileText, Settings as SettingsIcon, Award, Building, CheckCircle} from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()
  const { microCreches, activeMicroCreche, setActiveMicroCreche } = useMicroCreche()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  if (!user) return null

  // Mock stats
  const stats = [
    { label: 'Événements créés', value: '24', icon: Calendar, color: 'bg-blue-500' },
    { label: 'Jours travaillés', value: '18', icon: Briefcase, color: 'bg-green-500' },
    { label: 'Documents', value: '6', icon: FileText, color: 'bg-purple-500' }
  ]

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Mon Profil</h1>
          <p className="text-gray-600 mt-1">Gérez vos informations personnelles</p>
        </div>
        <button
          onClick={() => navigate('/profile/settings')}
          className="btn-secondary flex items-center gap-2"
        >
          <SettingsIcon className="w-4 h-4" />
          Paramètres
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={`${stat.color} w-14 h-14 rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0B1220]">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
      >
        {/* Header with Avatar */}
        <div className="bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] p-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl">
              <span className="text-4xl font-bold text-[#1E63FF]">
                {user.email?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 text-white">
              <h2 className="text-2xl font-bold">{user.email}</h2>
              <div className="flex items-center gap-2 mt-2">
                <Award className="w-5 h-5" />
                <span className="text-lg opacity-90">Employé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Email</div>
              <div className="text-[#0B1220] font-medium">{user.email}</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Téléphone</div>
              <div className="text-[#0B1220] font-medium">+33 6 12 34 56 78</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Adresse</div>
              <div className="text-[#0B1220] font-medium">123 Rue de la Crèche, 75001 Paris</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <Briefcase className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Poste</div>
              <div className="text-[#0B1220] font-medium">Éducatrice</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <Calendar className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Date d'entrée</div>
              <div className="text-[#0B1220] font-medium">01/09/2023</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 text-[#1E63FF]" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-500">Contrat</div>
              <div className="text-[#0B1220] font-medium">CDI - Temps plein</div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-gray-200 p-6 flex gap-3">
          <button className="btn-primary flex-1">
            Modifier mes informations
          </button>
          <button className="btn-secondary">
            Télécharger mon CV
          </button>
        </div>
      </motion.div>

      {/* Micro-Crèches Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-[#0B1220] flex items-center gap-2">
            <Building className="w-6 h-6 text-[#1E63FF]" />
            Mes Micro-Crèches
          </h3>
          <button
            onClick={() => navigate('/app/micro-creches')}
            className="btn-primary text-sm"
          >
            Gérer
          </button>
        </div>

        {microCreches.length === 0 ? (
          <div className="text-center py-12">
            <Building className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Aucune micro-crèche associée</p>
            <button
              onClick={() => navigate('/app/micro-creches')}
              className="btn-primary"
            >
              Créer une micro-crèche
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {microCreches.map((mc) => (
              <div
                key={mc.id}
                className={`relative p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  activeMicroCreche?.id === mc.id
                    ? 'border-[#1E63FF] bg-[#F5F8FF]'
                    : 'border-gray-200 hover:border-[#6EA8FF] bg-white'
                }`}
                onClick={() => setActiveMicroCreche(mc)}
              >
                {activeMicroCreche?.id === mc.id && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle className="w-6 h-6 text-[#1E63FF]" />
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <img
                    src={mc.photo}
                    alt={mc.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0B1220]">{mc.name}</h4>
                    <p className="text-sm text-gray-600">{mc.city}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Capacité : {mc.capacity} enfants
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Documents Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <h3 className="text-xl font-bold text-[#0B1220] mb-4 flex items-center gap-2">
          <FileText className="w-6 h-6 text-[#1E63FF]" />
          Mes Documents
        </h3>
        
        <div className="space-y-3">
          {[
            { name: 'Fiche de paie - Janvier 2024', date: '05/02/2024', size: '142 KB' },
            { name: 'Fiche de paie - Décembre 2023', date: '05/01/2024', size: '138 KB' },
            { name: 'Contrat de travail', date: '01/09/2023', size: '256 KB' }
          ].map((doc, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-[#F5F8FF] hover:bg-[#E8F1FF] transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-[#1E63FF]" />
                </div>
                <div>
                  <div className="font-medium text-[#0B1220]">{doc.name}</div>
                  <div className="text-sm text-gray-500">{doc.date} • {doc.size}</div>
                </div>
              </div>
              <button className="btn-secondary text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Télécharger
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}