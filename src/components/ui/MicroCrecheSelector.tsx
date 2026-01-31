import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {Building2, ChevronDown, Check} from 'lucide-react'
import { useMicroCreche } from '../../contexts/MicroCrecheContext'

export default function MicroCrecheSelector() {
  const { microCreches, activeMicroCreche, setActiveMicroCreche } = useMicroCreche()
  const [isOpen, setIsOpen] = useState(false)

  if (microCreches.length === 0) return null

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-2.5 bg-white border border-gray-200 rounded-xl hover:border-[#1E63FF] hover:shadow-md transition-all group"
      >
        {/* Photo */}
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] flex items-center justify-center overflow-hidden shrink-0">
          {activeMicroCreche?.photo ? (
            <img src={activeMicroCreche.photo} alt="" className="w-full h-full object-cover" />
          ) : (
            <Building2 className="w-5 h-5 text-white" />
          )}
        </div>

        {/* Info */}
        <div className="text-left hidden lg:block">
          <div className="text-sm font-bold text-[#0B1220] leading-tight">
            {activeMicroCreche?.name || 'Sélectionner'}
          </div>
          <div className="text-xs text-gray-500">
            {activeMicroCreche?.city || 'Micro-crèche'}
          </div>
        </div>

        {/* Chevron */}
        <ChevronDown className={`w-4 h-4 text-gray-400 group-hover:text-[#1E63FF] transition-all ${
          isOpen ? 'rotate-180' : ''
        }`} />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-30"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full mt-2 right-0 w-80 bg-white rounded-2xl border border-gray-200 shadow-2xl z-40 overflow-hidden"
            >
              <div className="p-2 max-h-96 overflow-y-auto">
                {microCreches.map((mc) => (
                  <button
                    key={mc.id}
                    onClick={() => {
                      setActiveMicroCreche(mc)
                      setIsOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      activeMicroCreche?.id === mc.id
                        ? 'bg-[#F5F8FF] border-2 border-[#1E63FF]'
                        : 'hover:bg-gray-50 border-2 border-transparent'
                    }`}
                  >
                    {/* Photo */}
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] flex items-center justify-center overflow-hidden shrink-0">
                      {mc.photo ? (
                        <img src={mc.photo} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-6 h-6 text-white" />
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-left">
                      <div className="font-bold text-[#0B1220] leading-tight mb-0.5">
                        {mc.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {mc.city} • {mc.capacity || 0} places
                      </div>
                    </div>

                    {/* Check */}
                    {activeMicroCreche?.id === mc.id && (
                      <div className="w-6 h-6 bg-[#1E63FF] rounded-full flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}