import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type MicroCreche = {
  id: string
  name: string
  address: string
  city: string
  photo: string
  capacity: number
  settings?: any
}

type MicroCrecheContextType = {
  microCreches: MicroCreche[]
  activeMicroCreche: MicroCreche | null
  setActiveMicroCreche: (microCreche: MicroCreche) => void
  addMicroCreche: (microCreche: Omit<MicroCreche, 'id'>) => void
  updateMicroCreche: (id: string, data: Partial<MicroCreche>) => void
  deleteMicroCreche: (id: string) => void
}

const MicroCrecheContext = createContext<MicroCrecheContextType | null>(null)

const STORAGE_KEY = 'microcreches'
const ACTIVE_KEY = 'active_microcreche_id'

// Seed data
const SEED_DATA: MicroCreche[] = [
  {
    id: '1',
    name: 'Les Petits Pas',
    address: '12 Rue de la République',
    city: 'Lyon',
    photo: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=300&fit=crop',
    capacity: 10
  },
  {
    id: '2',
    name: 'Les Bout\'choux',
    address: '45 Avenue des Fleurs',
    city: 'Paris',
    photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop',
    capacity: 12
  }
]

export function MicroCrecheProvider({ children }: { children: ReactNode }) {
  const [microCreches, setMicroCreches] = useState<MicroCreche[]>([])
  const [activeMicroCreche, setActiveMicroCrecheState] = useState<MicroCreche | null>(null)

  // Load data
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    const data = stored ? JSON.parse(stored) : SEED_DATA
    setMicroCreches(data)
    
    // Load active
    const activeId = localStorage.getItem(ACTIVE_KEY)
    const active = activeId ? data.find((mc: MicroCreche) => mc.id === activeId) : data[0]
    setActiveMicroCrecheState(active || data[0])
  }, [])

  const save = (data: MicroCreche[]) => {
    setMicroCreches(data)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  const setActiveMicroCreche = (microCreche: MicroCreche) => {
    setActiveMicroCrecheState(microCreche)
    localStorage.setItem(ACTIVE_KEY, microCreche.id)
  }

  const addMicroCreche = (data: Omit<MicroCreche, 'id'>) => {
    const newMC = { ...data, id: Date.now().toString() }
    save([...microCreches, newMC])
  }

  const updateMicroCreche = (id: string, data: Partial<MicroCreche>) => {
    save(microCreches.map(mc => mc.id === id ? { ...mc, ...data } : mc))
  }

  const deleteMicroCreche = (id: string) => {
    save(microCreches.filter(mc => mc.id !== id))
  }

  return (
    <MicroCrecheContext.Provider value={{
      microCreches,
      activeMicroCreche,
      setActiveMicroCreche,
      addMicroCreche,
      updateMicroCreche,
      deleteMicroCreche
    }}>
      {children}
    </MicroCrecheContext.Provider>
  )
}

export function useMicroCreche() {
  const context = useContext(MicroCrecheContext)
  if (!context) throw new Error('useMicroCreche must be used within MicroCrecheProvider')
  return context
}