import { motion } from 'framer-motion'
import {Check, X} from 'lucide-react'

interface PasswordStrengthMeterProps {
  password: string
}

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const criteria = [
    { label: 'Au moins 8 caractères', test: (p: string) => p.length >= 8 },
    { label: 'Une lettre majuscule', test: (p: string) => /[A-Z]/.test(p) },
    { label: 'Une lettre minuscule', test: (p: string) => /[a-z]/.test(p) },
    { label: 'Un chiffre', test: (p: string) => /\d/.test(p) }
  ]

  const strength = criteria.filter(c => c.test(password)).length
  const percentage = (strength / criteria.length) * 100

  const getStrengthColor = () => {
    if (strength <= 1) return 'bg-red-500'
    if (strength === 2) return 'bg-orange-500'
    if (strength === 3) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  const getStrengthLabel = () => {
    if (strength <= 1) return 'Faible'
    if (strength === 2) return 'Moyen'
    if (strength === 3) return 'Bon'
    return 'Excellent'
  }

  if (!password) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-2 mt-2"
    >
      {/* Barre de force */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.3 }}
            className={`h-full ${getStrengthColor()}`}
          />
        </div>
        <span className="text-xs font-medium text-gray-600 min-w-[60px]">
          {getStrengthLabel()}
        </span>
      </div>

      {/* Critères */}
      <div className="space-y-1">
        {criteria.map((criterion, index) => {
          const isValid = criterion.test(password)
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-2 text-xs"
            >
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                isValid ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                {isValid ? (
                  <Check className="w-3 h-3 text-green-600" />
                ) : (
                  <X className="w-3 h-3 text-gray-400" />
                )}
              </div>
              <span className={isValid ? 'text-green-700' : 'text-gray-500'}>
                {criterion.label}
              </span>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
