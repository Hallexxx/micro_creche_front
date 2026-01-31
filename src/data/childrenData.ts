export type Child = {
  id: string
  firstName: string
  lastName: string
  birthDate: string
  group: string
  microCrecheId: string
  avatar: string
  guardians: {
    name: string
    phone: string
    email: string
  }[]
  schedule: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
  }
  allergies?: string
  notes?: string
}

const STORAGE_KEY = 'children_data'

export const SEED_CHILDREN: Child[] = [
  {
    id: '1',
    firstName: 'Lucas',
    lastName: 'Petit',
    birthDate: '2022-05-15',
    group: 'Bébés',
    microCrecheId: '1',
    avatar: 'https://i.pravatar.cc/150?img=12',
    guardians: [
      { name: 'Jean Petit', phone: '06 11 22 33 44', email: 'jean.petit@example.com' },
      { name: 'Anne Petit', phone: '06 22 33 44 55', email: 'anne.petit@example.com' }
    ],
    schedule: {
      monday: '08:30-16:30',
      tuesday: '08:30-16:30',
      wednesday: '',
      thursday: '08:30-16:30',
      friday: '08:30-16:30'
    },
    allergies: 'Arachides',
    notes: 'Fait encore la sieste'
  },
  {
    id: '2',
    firstName: 'Emma',
    lastName: 'Rousseau',
    birthDate: '2021-08-22',
    group: 'Moyens',
    microCrecheId: '1',
    avatar: 'https://i.pravatar.cc/150?img=16',
    guardians: [
      { name: 'Marc Rousseau', phone: '06 33 44 55 66', email: 'marc.rousseau@example.com' }
    ],
    schedule: {
      monday: '09:00-17:00',
      tuesday: '09:00-17:00',
      wednesday: '09:00-17:00',
      thursday: '',
      friday: '09:00-17:00'
    },
    notes: 'Très sociable'
  },
  {
    id: '3',
    firstName: 'Léo',
    lastName: 'Garcia',
    birthDate: '2022-11-10',
    group: 'Bébés',
    microCrecheId: '1',
    avatar: 'https://i.pravatar.cc/150?img=13',
    guardians: [
      { name: 'Sofia Garcia', phone: '06 44 55 66 77', email: 'sofia.garcia@example.com' }
    ],
    schedule: {
      monday: '08:00-16:00',
      tuesday: '08:00-16:00',
      wednesday: '08:00-16:00',
      thursday: '08:00-16:00',
      friday: '08:00-16:00'
    },
    allergies: 'Lactose'
  },
  {
    id: '4',
    firstName: 'Chloé',
    lastName: 'Moreau',
    birthDate: '2021-03-18',
    group: 'Moyens',
    microCrecheId: '1',
    avatar: 'https://i.pravatar.cc/150?img=20',
    guardians: [
      { name: 'Pierre Moreau', phone: '06 55 66 77 88', email: 'pierre.moreau@example.com' }
    ],
    schedule: {
      monday: '09:30-15:30',
      tuesday: '',
      wednesday: '09:30-15:30',
      thursday: '09:30-15:30',
      friday: '09:30-15:30'
    }
  },
  {
    id: '5',
    firstName: 'Noah',
    lastName: 'Laurent',
    birthDate: '2021-07-05',
    group: 'Moyens',
    microCrecheId: '2',
    avatar: 'https://i.pravatar.cc/150?img=14',
    guardians: [
      { name: 'Julie Laurent', phone: '06 66 77 88 99', email: 'julie.laurent@example.com' }
    ],
    schedule: {
      monday: '08:00-17:00',
      tuesday: '08:00-17:00',
      wednesday: '08:00-17:00',
      thursday: '08:00-17:00',
      friday: '08:00-14:00'
    }
  }
]

export function loadChildren(): Child[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_CHILDREN))
  return SEED_CHILDREN
}

export function saveChildren(children: Child[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(children))
}

export function addChild(child: Omit<Child, 'id'>): Child {
  const children = loadChildren()
  const newChild = { ...child, id: Date.now().toString() }
  saveChildren([...children, newChild])
  return newChild
}

export function updateChild(id: string, data: Partial<Child>) {
  const children = loadChildren()
  const updated = children.map(c => c.id === id ? { ...c, ...data } : c)
  saveChildren(updated)
}

export function deleteChild(id: string) {
  const children = loadChildren()
  saveChildren(children.filter(c => c.id !== id))
}

export function getChildrenByMicroCreche(microCrecheId: string): Child[] {
  return loadChildren().filter(c => c.microCrecheId === microCrecheId)
}