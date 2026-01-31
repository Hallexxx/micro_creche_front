// Mock Data pour l'application de gestion de planning micro-crèche

export type UserRole = 'ADMIN' | 'EMPLOYE'

export type User = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: UserRole
  position: string
  contractType: string
  startDate: string
  address: string
  microcrecheId: string
  avatar?: string
  color: string
}

export type Group = {
  id: string
  name: string
  ageRange: string
  capacity: number
  color: string
}

export type Child = {
  id: string
  firstName: string
  lastName: string
  birthDate: string
  groupId: string
  guardians: string[]
  allergies?: string
  notes?: string
  avatar?: string
}

export type ScheduleEvent = {
  id: string
  userId?: string
  childId?: string
  start: string
  end: string
  type: 'shift' | 'pause' | 'absence' | 'presence' | 'half-day'
  status: 'confirmed' | 'pending' | 'cancelled'
  location?: string
  notes?: string
  color: string
}

export type Payslip = {
  id: string
  userId: string
  month: number
  year: number
  fileName: string
  fileUrl: string
  createdAt: string
}

// GROUPES
export const groups: Group[] = [
  {
    id: 'g1',
    name: 'Bébés',
    ageRange: '3-12 mois',
    capacity: 5,
    color: 'bg-pink-500'
  },
  {
    id: 'g2',
    name: 'Moyens/Grands',
    ageRange: '1-3 ans',
    capacity: 10,
    color: 'bg-purple-500'
  }
]

// UTILISATEURS (Employés)
export const users: User[] = [
  {
    id: 'u1',
    firstName: 'Sophie',
    lastName: 'Chevalier',
    email: 'sophie.chevalier@microcreche.fr',
    phone: '06 12 34 56 78',
    role: 'ADMIN',
    position: 'Directrice',
    contractType: 'CDI',
    startDate: '2020-09-01',
    address: '12 Rue de la Paix, 75001 Paris',
    microcrecheId: 'mc1',
    color: 'bg-blue-500'
  },
  {
    id: 'u2',
    firstName: 'Marie',
    lastName: 'Dubois',
    email: 'marie.dubois@microcreche.fr',
    phone: '06 23 45 67 89',
    role: 'EMPLOYE',
    position: 'Auxiliaire petite enfance',
    contractType: 'CDI',
    startDate: '2021-03-15',
    address: '45 Avenue Victor Hugo, 75016 Paris',
    microcrecheId: 'mc1',
    color: 'bg-green-500'
  },
  {
    id: 'u3',
    firstName: 'Lucas',
    lastName: 'Martin',
    email: 'lucas.martin@microcreche.fr',
    phone: '06 34 56 78 90',
    role: 'EMPLOYE',
    position: 'Éducateur jeunes enfants',
    contractType: 'CDI',
    startDate: '2019-11-01',
    address: '78 Boulevard Saint-Germain, 75005 Paris',
    microcrecheId: 'mc1',
    color: 'bg-indigo-500'
  },
  {
    id: 'u4',
    firstName: 'Camille',
    lastName: 'Rousseau',
    email: 'camille.rousseau@microcreche.fr',
    phone: '06 45 67 89 01',
    role: 'EMPLOYE',
    position: 'Auxiliaire petite enfance',
    contractType: 'CDD',
    startDate: '2023-01-10',
    address: '23 Rue du Commerce, 75015 Paris',
    microcrecheId: 'mc1',
    color: 'bg-orange-500'
  }
]

// ENFANTS
export const children: Child[] = [
  {
    id: 'c1',
    firstName: 'Léa',
    lastName: 'Moreau',
    birthDate: '2023-01-15',
    groupId: 'g1',
    guardians: ['Anna Moreau', 'Pierre Moreau'],
    allergies: 'Arachides',
    notes: 'Sieste vers 13h'
  },
  {
    id: 'c2',
    firstName: 'Noah',
    lastName: 'Lefebvre',
    birthDate: '2022-06-20',
    groupId: 'g2',
    guardians: ['Julie Lefebvre', 'Marc Lefebvre']
  },
  {
    id: 'c3',
    firstName: 'Emma',
    lastName: 'Laurent',
    birthDate: '2023-03-10',
    groupId: 'g1',
    guardians: ['Sophie Laurent'],
    notes: 'Dort peu le matin'
  },
  {
    id: 'c4',
    firstName: 'Louis',
    lastName: 'Bernard',
    birthDate: '2021-11-05',
    groupId: 'g2',
    guardians: ['Claire Bernard', 'Thomas Bernard']
  },
  {
    id: 'c5',
    firstName: 'Chloé',
    lastName: 'Petit',
    birthDate: '2022-09-18',
    groupId: 'g2',
    guardians: ['Isabelle Petit'],
    allergies: 'Lactose'
  },
  {
    id: 'c6',
    firstName: 'Gabriel',
    lastName: 'Roux',
    birthDate: '2023-02-28',
    groupId: 'g1',
    guardians: ['Marie Roux', 'Antoine Roux']
  },
  {
    id: 'c7',
    firstName: 'Jade',
    lastName: 'Fournier',
    birthDate: '2022-04-12',
    groupId: 'g2',
    guardians: ['Laura Fournier']
  },
  {
    id: 'c8',
    firstName: 'Lucas',
    lastName: 'Girard',
    birthDate: '2021-12-30',
    groupId: 'g2',
    guardians: ['Nathalie Girard', 'David Girard']
  },
  {
    id: 'c9',
    firstName: 'Lina',
    lastName: 'Blanc',
    birthDate: '2023-05-08',
    groupId: 'g1',
    guardians: ['Emma Blanc'],
    notes: 'Allergie pollen - surveiller'
  },
  {
    id: 'c10',
    firstName: 'Tom',
    lastName: 'Simon',
    birthDate: '2022-07-22',
    groupId: 'g2',
    guardians: ['Céline Simon', 'Julien Simon']
  }
]

// Helper pour générer des dates de la semaine courante
const getDateForDay = (dayOffset: number, hour: number, minute: number = 0) => {
  const date = new Date()
  const currentDay = date.getDay()
  const monday = new Date(date)
  monday.setDate(date.getDate() - currentDay + (currentDay === 0 ? -6 : 1))
  monday.setDate(monday.getDate() + dayOffset)
  monday.setHours(hour, minute, 0, 0)
  return monday.toISOString()
}

// PLANNING EMPLOYÉS
export const employeeSchedule: ScheduleEvent[] = [
  // Sophie (Directrice) - Lundi
  {
    id: 'es1',
    userId: 'u1',
    start: getDateForDay(0, 8, 0),
    end: getDateForDay(0, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Bureau + Salle principale',
    notes: 'Réunion administrative 14h',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  // Marie - Lundi
  {
    id: 'es2',
    userId: 'u2',
    start: getDateForDay(0, 9, 0),
    end: getDateForDay(0, 17, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  // Lucas - Lundi
  {
    id: 'es3',
    userId: 'u3',
    start: getDateForDay(0, 8, 30),
    end: getDateForDay(0, 16, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },
  // Camille - Lundi
  {
    id: 'es4',
    userId: 'u4',
    start: getDateForDay(0, 12, 0),
    end: getDateForDay(0, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    notes: 'Relève après-midi',
    color: 'bg-gradient-to-br from-orange-500 to-orange-600'
  },

  // Mardi
  {
    id: 'es5',
    userId: 'u1',
    start: getDateForDay(1, 8, 0),
    end: getDateForDay(1, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Bureau',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: 'es6',
    userId: 'u2',
    start: getDateForDay(1, 9, 0),
    end: getDateForDay(1, 17, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  {
    id: 'es7',
    userId: 'u3',
    start: getDateForDay(1, 8, 30),
    end: getDateForDay(1, 16, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },

  // Mercredi
  {
    id: 'es8',
    userId: 'u1',
    start: getDateForDay(2, 8, 0),
    end: getDateForDay(2, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Bureau',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: 'es9',
    userId: 'u2',
    start: getDateForDay(2, 9, 0),
    end: getDateForDay(2, 12, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    notes: 'Demi-journée',
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  {
    id: 'es10',
    userId: 'u3',
    start: getDateForDay(2, 8, 30),
    end: getDateForDay(2, 16, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },
  {
    id: 'es11',
    userId: 'u4',
    start: getDateForDay(2, 13, 0),
    end: getDateForDay(2, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    notes: 'Remplacement après-midi',
    color: 'bg-gradient-to-br from-orange-500 to-orange-600'
  },

  // Jeudi
  {
    id: 'es12',
    userId: 'u1',
    start: getDateForDay(3, 8, 0),
    end: getDateForDay(3, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Bureau',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: 'es13',
    userId: 'u2',
    start: getDateForDay(3, 9, 0),
    end: getDateForDay(3, 17, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  {
    id: 'es14',
    userId: 'u3',
    start: getDateForDay(3, 8, 30),
    end: getDateForDay(3, 16, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },

  // Vendredi
  {
    id: 'es15',
    userId: 'u1',
    start: getDateForDay(4, 8, 0),
    end: getDateForDay(4, 17, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Bureau',
    notes: 'Départ anticipé',
    color: 'bg-gradient-to-br from-blue-500 to-blue-600'
  },
  {
    id: 'es16',
    userId: 'u2',
    start: getDateForDay(4, 9, 0),
    end: getDateForDay(4, 17, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Bébés',
    color: 'bg-gradient-to-br from-green-500 to-green-600'
  },
  {
    id: 'es17',
    userId: 'u3',
    start: getDateForDay(4, 8, 30),
    end: getDateForDay(4, 16, 30),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
  },
  {
    id: 'es18',
    userId: 'u4',
    start: getDateForDay(4, 12, 0),
    end: getDateForDay(4, 18, 0),
    type: 'shift',
    status: 'confirmed',
    location: 'Salle Moyens/Grands',
    color: 'bg-gradient-to-br from-orange-500 to-orange-600'
  }
]

// PLANNING ENFANTS
export const childrenSchedule: ScheduleEvent[] = [
  // Lundi
  { id: 'cs1', childId: 'c1', start: getDateForDay(0, 8, 30), end: getDateForDay(0, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', notes: 'Sieste 13h-15h', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs2', childId: 'c2', start: getDateForDay(0, 9, 0), end: getDateForDay(0, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs3', childId: 'c3', start: getDateForDay(0, 8, 0), end: getDateForDay(0, 16, 30), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs4', childId: 'c4', start: getDateForDay(0, 8, 30), end: getDateForDay(0, 17, 30), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs5', childId: 'c5', start: getDateForDay(0, 9, 0), end: getDateForDay(0, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs6', childId: 'c6', start: getDateForDay(0, 8, 15), end: getDateForDay(0, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs7', childId: 'c7', start: getDateForDay(0, 9, 30), end: getDateForDay(0, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs8', childId: 'c8', start: getDateForDay(0, 8, 0), end: getDateForDay(0, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },

  // Mardi
  { id: 'cs9', childId: 'c1', start: getDateForDay(1, 8, 30), end: getDateForDay(1, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs10', childId: 'c2', start: getDateForDay(1, 9, 0), end: getDateForDay(1, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs11', childId: 'c3', start: getDateForDay(1, 8, 0), end: getDateForDay(1, 12, 30), type: 'half-day', status: 'confirmed', location: 'Groupe Bébés', notes: 'Demi-journée', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs12', childId: 'c4', start: getDateForDay(1, 8, 30), end: getDateForDay(1, 17, 30), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs13', childId: 'c5', start: getDateForDay(1, 9, 0), end: getDateForDay(1, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs14', childId: 'c7', start: getDateForDay(1, 9, 30), end: getDateForDay(1, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs15', childId: 'c8', start: getDateForDay(1, 8, 0), end: getDateForDay(1, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs16', childId: 'c10', start: getDateForDay(1, 8, 45), end: getDateForDay(1, 17, 15), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },

  // Mercredi
  { id: 'cs17', childId: 'c1', start: getDateForDay(2, 8, 30), end: getDateForDay(2, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs18', childId: 'c2', start: getDateForDay(2, 9, 0), end: getDateForDay(2, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs19', childId: 'c3', start: getDateForDay(2, 8, 0), end: getDateForDay(2, 16, 30), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs20', childId: 'c6', start: getDateForDay(2, 8, 15), end: getDateForDay(2, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs21', childId: 'c7', start: getDateForDay(2, 9, 30), end: getDateForDay(2, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs22', childId: 'c9', start: getDateForDay(2, 9, 0), end: getDateForDay(2, 16, 30), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', notes: 'Surveiller allergie', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },

  // Jeudi
  { id: 'cs23', childId: 'c1', start: getDateForDay(3, 8, 30), end: getDateForDay(3, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs24', childId: 'c2', start: getDateForDay(3, 9, 0), end: getDateForDay(3, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs25', childId: 'c4', start: getDateForDay(3, 8, 30), end: getDateForDay(3, 17, 30), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs26', childId: 'c5', start: getDateForDay(3, 9, 0), end: getDateForDay(3, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs27', childId: 'c8', start: getDateForDay(3, 8, 0), end: getDateForDay(3, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs28', childId: 'c10', start: getDateForDay(3, 8, 45), end: getDateForDay(3, 17, 15), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },

  // Vendredi
  { id: 'cs29', childId: 'c1', start: getDateForDay(4, 8, 30), end: getDateForDay(4, 17, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs30', childId: 'c2', start: getDateForDay(4, 9, 0), end: getDateForDay(4, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs31', childId: 'c3', start: getDateForDay(4, 8, 0), end: getDateForDay(4, 16, 30), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs32', childId: 'c4', start: getDateForDay(4, 8, 30), end: getDateForDay(4, 17, 30), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
  { id: 'cs33', childId: 'c6', start: getDateForDay(4, 8, 15), end: getDateForDay(4, 16, 0), type: 'presence', status: 'confirmed', location: 'Groupe Bébés', color: 'bg-gradient-to-br from-pink-500 to-pink-600' },
  { id: 'cs34', childId: 'c7', start: getDateForDay(4, 9, 30), end: getDateForDay(4, 18, 0), type: 'presence', status: 'confirmed', location: 'Groupe Moyens/Grands', color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
]

// FICHES DE PAIE
export const payslips: Payslip[] = [
  { id: 'p1', userId: 'u1', month: 12, year: 2024, fileName: 'Fiche_paie_Dec_2024.pdf', fileUrl: '#', createdAt: '2025-01-05T10:00:00Z' },
  { id: 'p2', userId: 'u1', month: 11, year: 2024, fileName: 'Fiche_paie_Nov_2024.pdf', fileUrl: '#', createdAt: '2024-12-05T10:00:00Z' },
  { id: 'p3', userId: 'u1', month: 10, year: 2024, fileName: 'Fiche_paie_Oct_2024.pdf', fileUrl: '#', createdAt: '2024-11-05T10:00:00Z' },
  { id: 'p4', userId: 'u1', month: 9, year: 2024, fileName: 'Fiche_paie_Sep_2024.pdf', fileUrl: '#', createdAt: '2024-10-05T10:00:00Z' },
  { id: 'p5', userId: 'u1', month: 8, year: 2024, fileName: 'Fiche_paie_Aout_2024.pdf', fileUrl: '#', createdAt: '2024-09-05T10:00:00Z' },
  { id: 'p6', userId: 'u1', month: 7, year: 2024, fileName: 'Fiche_paie_Juil_2024.pdf', fileUrl: '#', createdAt: '2024-08-05T10:00:00Z' },
  
  { id: 'p7', userId: 'u2', month: 12, year: 2024, fileName: 'Fiche_paie_Dec_2024.pdf', fileUrl: '#', createdAt: '2025-01-05T10:00:00Z' },
  { id: 'p8', userId: 'u2', month: 11, year: 2024, fileName: 'Fiche_paie_Nov_2024.pdf', fileUrl: '#', createdAt: '2024-12-05T10:00:00Z' },
  { id: 'p9', userId: 'u2', month: 10, year: 2024, fileName: 'Fiche_paie_Oct_2024.pdf', fileUrl: '#', createdAt: '2024-11-05T10:00:00Z' },
  { id: 'p10', userId: 'u2', month: 9, year: 2024, fileName: 'Fiche_paie_Sep_2024.pdf', fileUrl: '#', createdAt: '2024-10-05T10:00:00Z' },
  { id: 'p11', userId: 'u2', month: 8, year: 2024, fileName: 'Fiche_paie_Aout_2024.pdf', fileUrl: '#', createdAt: '2024-09-05T10:00:00Z' },
  { id: 'p12', userId: 'u2', month: 7, year: 2024, fileName: 'Fiche_paie_Juil_2024.pdf', fileUrl: '#', createdAt: '2024-08-05T10:00:00Z' },
]

// Utilisateur connecté par défaut (peut être changé)
export let currentUser: User = users[0] // Sophie (ADMIN) par défaut

export const setCurrentUser = (userId: string) => {
  const user = users.find(u => u.id === userId)
  if (user) currentUser = user
}
