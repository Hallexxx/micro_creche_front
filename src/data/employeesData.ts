export type Employee = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  position: string
  contractType: 'CDI' | 'CDD'
  startDate: string
  avatar: string
  microCrecheId: string
  weeklyHours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
}

const STORAGE_KEY = 'employees_data'

export const SEED_EMPLOYEES: Employee[] = [
  {
    id: '1',
    firstName: 'Sophie',
    lastName: 'Martin',
    email: 'sophie.martin@example.com',
    phone: '06 12 34 56 78',
    role: 'Éducatrice',
    position: 'Responsable Bébés',
    contractType: 'CDI',
    startDate: '2020-09-01',
    avatar: 'https://i.pravatar.cc/150?img=1',
    microCrecheId: '1',
    weeklyHours: {
      monday: '08:00-16:00',
      tuesday: '08:00-16:00',
      wednesday: '08:00-16:00',
      thursday: '08:00-16:00',
      friday: '08:00-16:00',
      saturday: '',
      sunday: ''
    }
  },
  {
    id: '2',
    firstName: 'Marie',
    lastName: 'Dubois',
    email: 'marie.dubois@example.com',
    phone: '06 23 45 67 89',
    role: 'Auxiliaire',
    position: 'Section Moyens',
    contractType: 'CDI',
    startDate: '2021-03-15',
    avatar: 'https://i.pravatar.cc/150?img=5',
    microCrecheId: '1',
    weeklyHours: {
      monday: '09:00-17:00',
      tuesday: '09:00-17:00',
      wednesday: '',
      thursday: '09:00-17:00',
      friday: '09:00-17:00',
      saturday: '',
      sunday: ''
    }
  },
  {
    id: '3',
    firstName: 'Claire',
    lastName: 'Bernard',
    email: 'claire.bernard@example.com',
    phone: '06 34 56 78 90',
    role: 'Directrice',
    position: 'Direction',
    contractType: 'CDI',
    startDate: '2019-01-10',
    avatar: 'https://i.pravatar.cc/150?img=9',
    microCrecheId: '1',
    weeklyHours: {
      monday: '07:30-15:30',
      tuesday: '07:30-15:30',
      wednesday: '07:30-15:30',
      thursday: '07:30-15:30',
      friday: '07:30-12:30',
      saturday: '',
      sunday: ''
    }
  },
  {
    id: '4',
    firstName: 'Julie',
    lastName: 'Rousseau',
    email: 'julie.rousseau@example.com',
    phone: '06 45 67 89 01',
    role: 'Auxiliaire',
    position: 'Remplaçante',
    contractType: 'CDD',
    startDate: '2023-06-01',
    avatar: 'https://i.pravatar.cc/150?img=10',
    microCrecheId: '2',
    weeklyHours: {
      monday: '08:30-16:30',
      tuesday: '08:30-16:30',
      wednesday: '08:30-16:30',
      thursday: '',
      friday: '08:30-16:30',
      saturday: '',
      sunday: ''
    }
  }
]

export function loadEmployees(): Employee[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EMPLOYEES))
  return SEED_EMPLOYEES
}

export function saveEmployees(employees: Employee[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
}

export function addEmployee(employee: Omit<Employee, 'id'>): Employee {
  const employees = loadEmployees()
  const newEmployee = { ...employee, id: Date.now().toString() }
  saveEmployees([...employees, newEmployee])
  return newEmployee
}

export function updateEmployee(id: string, data: Partial<Employee>) {
  const employees = loadEmployees()
  const updated = employees.map(e => e.id === id ? { ...e, ...data } : e)
  saveEmployees(updated)
}

export function deleteEmployee(id: string) {
  const employees = loadEmployees()
  saveEmployees(employees.filter(e => e.id !== id))
}

export function getEmployeesByMicroCreche(microCrecheId: string): Employee[] {
  return loadEmployees().filter(e => e.microCrecheId === microCrecheId)
}