import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import {Bell, Moon, Globe, Clock, Save, ArrowLeft} from 'lucide-react'

export default function SettingsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    darkMode: false,
    language: 'fr',
    timezone: 'Europe/Paris',
    timeFormat: '24h'
  })

  const handleSave = () => {
    localStorage.setItem('user_settings', JSON.stringify(settings))
    // Show success toast (will implement)
    alert('Paramètres enregistrés avec succès !')
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/profile')}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-gray-200 hover:border-[#1E63FF] hover:bg-[#F5F8FF] transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-[#0B1220]">Paramètres</h1>
          <p className="text-gray-600 mt-1">Personnalisez votre expérience</p>
        </div>
      </div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center">
            <Bell className="w-6 h-6 text-[#1E63FF]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">Notifications</h2>
            <p className="text-sm text-gray-600">Gérez vos préférences de notification</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F8FF]">
            <div>
              <div className="font-medium text-[#0B1220]">Notifications push</div>
              <div className="text-sm text-gray-600">Recevoir des notifications dans l'app</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={e => setSettings({ ...settings, notifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1E63FF]"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F8FF]">
            <div>
              <div className="font-medium text-[#0B1220]">Notifications email</div>
              <div className="text-sm text-gray-600">Recevoir des emails pour les changements importants</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={e => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1E63FF]"></div>
            </label>
          </div>
        </div>
      </motion.div>

      {/* Apparence */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center">
            <Moon className="w-6 h-6 text-[#1E63FF]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">Apparence</h2>
            <p className="text-sm text-gray-600">Personnalisez l'interface</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F8FF]">
          <div>
            <div className="font-medium text-[#0B1220]">Mode sombre</div>
            <div className="text-sm text-gray-600">Activer le thème sombre</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={e => setSettings({ ...settings, darkMode: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1E63FF]"></div>
          </label>
        </div>
      </motion.div>

      {/* Région & Langue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-[#F5F8FF] rounded-xl flex items-center justify-center">
            <Globe className="w-6 h-6 text-[#1E63FF]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">Région & Langue</h2>
            <p className="text-sm text-gray-600">Définissez vos préférences régionales</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Langue</label>
            <select
              value={settings.language}
              onChange={e => setSettings({ ...settings, language: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Fuseau horaire</label>
            <select
              value={settings.timezone}
              onChange={e => setSettings({ ...settings, timezone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1E63FF] focus:border-transparent"
            >
              <option value="Europe/Paris">Paris (GMT+1)</option>
              <option value="Europe/London">London (GMT+0)</option>
              <option value="America/New_York">New York (GMT-5)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Format de l'heure</label>
            <div className="flex gap-3">
              <button
                onClick={() => setSettings({ ...settings, timeFormat: '12h' })}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                  settings.timeFormat === '12h'
                    ? 'bg-[#1E63FF] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                12 heures
              </button>
              <button
                onClick={() => setSettings({ ...settings, timeFormat: '24h' })}
                className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                  settings.timeFormat === '24h'
                    ? 'bg-[#1E63FF] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                24 heures
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={handleSave}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Enregistrer les paramètres
        </button>
      </motion.div>
    </div>
  )
}