import { motion } from 'framer-motion'
import {CheckCircle2, Clock, AlertCircle, FileText, Eye, XCircle} from 'lucide-react'

interface StatusBadgeProps {
  status: 'draft' | 'sent' | 'viewed' | 'signed' | 'rejected' | 'pending' | 'active' | 'inactive'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export default function StatusBadge({ status, size = 'md', animated = true }: StatusBadgeProps) {
  const config = {
    draft: {
      label: 'Brouillon',
      icon: FileText,
      bg: 'bg-gray-100',
      text: 'text-gray-700',
      iconColor: 'text-gray-500'
    },
    sent: {
      label: 'Envoyé',
      icon: Clock,
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      iconColor: 'text-blue-500'
    },
    viewed: {
      label: 'Consulté',
      icon: Eye,
      bg: 'bg-purple-100',
      text: 'text-purple-700',
      iconColor: 'text-purple-500'
    },
    signed: {
      label: 'Signé',
      icon: CheckCircle2,
      bg: 'bg-green-100',
      text: 'text-green-700',
      iconColor: 'text-green-500'
    },
    rejected: {
      label: 'Refusé',
      icon: XCircle,
      bg: 'bg-red-100',
      text: 'text-red-700',
      iconColor: 'text-red-500'
    },
    pending: {
      label: 'En attente',
      icon: Clock,
      bg: 'bg-orange-100',
      text: 'text-orange-700',
      iconColor: 'text-orange-500'
    },
    active: {
      label: 'Actif',
      icon: CheckCircle2,
      bg: 'bg-green-100',
      text: 'text-green-700',
      iconColor: 'text-green-500'
    },
    inactive: {
      label: 'Inactif',
      icon: AlertCircle,
      bg: 'bg-gray-100',
      text: 'text-gray-700',
      iconColor: 'text-gray-500'
    }
  }

  const { label, icon: Icon, bg, text, iconColor } = config[status]

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs gap-1',
    md: 'px-3 py-1.5 text-sm gap-1.5',
    lg: 'px-4 py-2 text-base gap-2'
  }

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  const Component = animated ? motion.span : 'span'
  const animationProps = animated ? {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.2 }
  } : {}

  return (
    <Component
      {...animationProps}
      className={`inline-flex items-center ${sizeClasses[size]} rounded-full ${bg} ${text} font-medium`}
    >
      <Icon className={`${iconSizes[size]} ${iconColor}`} />
      <span>{label}</span>
    </Component>
  )
}
