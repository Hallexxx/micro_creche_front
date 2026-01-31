import { motion } from 'framer-motion'

interface Tab {
  id: string
  label: string
  icon?: React.ReactNode
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
  variant?: 'default' | 'pills' | 'underline'
}

export default function Tabs({ tabs, activeTab, onChange, variant = 'default' }: TabsProps) {
  if (variant === 'pills') {
    return (
      <div className="flex gap-2 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center gap-2
              ${activeTab === tab.id 
                ? 'bg-[#1E63FF] text-white shadow-lg shadow-[#1E63FF]/20' 
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }
            `}
          >
            {tab.icon && <span className="w-5 h-5">{tab.icon}</span>}
            {tab.label}
            {tab.count !== undefined && (
              <span className={`
                px-2 py-0.5 rounded-full text-xs font-bold
                ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}
              `}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    )
  }

  if (variant === 'underline') {
    return (
      <div className="border-b border-gray-200">
        <div className="flex gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                relative px-1 py-4 font-medium transition-colors flex items-center gap-2
                ${activeTab === tab.id ? 'text-[#1E63FF]' : 'text-gray-500 hover:text-gray-700'}
              `}
            >
              {tab.icon && <span className="w-5 h-5">{tab.icon}</span>}
              {tab.label}
              {tab.count !== undefined && (
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-100">
                  {tab.count}
                </span>
              )}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1E63FF]"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <div className="bg-gray-100 p-1 rounded-xl inline-flex gap-1">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            relative px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2
            ${activeTab === tab.id 
              ? 'bg-white text-[#0B1220] shadow-sm' 
              : 'text-gray-600 hover:text-gray-900'
            }
          `}
        >
          {tab.icon && <span className="w-5 h-5">{tab.icon}</span>}
          {tab.label}
          {tab.count !== undefined && (
            <span className={`
              px-2 py-0.5 rounded-full text-xs font-bold
              ${activeTab === tab.id ? 'bg-[#1E63FF] text-white' : 'bg-gray-200 text-gray-600'}
            `}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
