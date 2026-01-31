/**
 * Service API centralisé pour la gestion des données
 * Toutes les requêtes incluent automatiquement le microCrecheId actif
 */

import { lumi } from '../lib/lumi'

// Types
export type Employee = {
  id: string
  name: string
  role: string
  email: string
  phone: string
  photo: string
  color: string
  microCrecheId: string
  schedule: { day: string; start: string; end: string; hours: number }[]
}

export type Child = {
  id: string
  name: string
  photo: string
  group: string
  parentName: string
  parentEmail: string
  parentPhone: string
  microCrecheId: string
  schedule: { day: string; start: string; end: string }[]
}

export type ScheduleEvent = {
  id: string
  title: string
  type: 'employee' | 'child'
  entityId: string
  start: Date
  end: Date
  status: string
  microCrecheId: string
  notes?: string
}

// Helpers
const getActiveMicroCrecheId = (): string => {
  const id = localStorage.getItem('active_microcreche_id')
  if (!id) throw new Error('Aucune micro-crèche active')
  return id
}

// Employees
export const employeesApi = {
  async list(microCrecheId?: string): Promise<Employee[]> {
    const id = microCrecheId || getActiveMicroCrecheId()
    // TODO: Replace with real API call
    // const result = await lumi.entities.employees.list({ where: { microCrecheId: id } })
    const stored = localStorage.getItem(`employees_${id}`)
    return stored ? JSON.parse(stored) : []
  },

  async get(employeeId: string): Promise<Employee | null> {
    const id = getActiveMicroCrecheId()
    const employees = await this.list(id)
    return employees.find(e => e.id === employeeId) || null
  },

  async create(data: Omit<Employee, 'id'>): Promise<Employee> {
    const id = getActiveMicroCrecheId()
    const newEmployee = { ...data, id: Date.now().toString(), microCrecheId: id }
    const employees = await this.list(id)
    const updated = [...employees, newEmployee]
    localStorage.setItem(`employees_${id}`, JSON.stringify(updated))
    return newEmployee
  },

  async update(employeeId: string, data: Partial<Employee>): Promise<Employee> {
    const id = getActiveMicroCrecheId()
    const employees = await this.list(id)
    const updated = employees.map(e => e.id === employeeId ? { ...e, ...data } : e)
    localStorage.setItem(`employees_${id}`, JSON.stringify(updated))
    return updated.find(e => e.id === employeeId)!
  },

  async delete(employeeId: string): Promise<void> {
    const id = getActiveMicroCrecheId()
    const employees = await this.list(id)
    const updated = employees.filter(e => e.id !== employeeId)
    localStorage.setItem(`employees_${id}`, JSON.stringify(updated))
  }
}

// Children
export const childrenApi = {
  async list(microCrecheId?: string): Promise<Child[]> {
    const id = microCrecheId || getActiveMicroCrecheId()
    const stored = localStorage.getItem(`children_${id}`)
    return stored ? JSON.parse(stored) : []
  },

  async get(childId: string): Promise<Child | null> {
    const id = getActiveMicroCrecheId()
    const children = await this.list(id)
    return children.find(c => c.id === childId) || null
  },

  async create(data: Omit<Child, 'id'>): Promise<Child> {
    const id = getActiveMicroCrecheId()
    const newChild = { ...data, id: Date.now().toString(), microCrecheId: id }
    const children = await this.list(id)
    const updated = [...children, newChild]
    localStorage.setItem(`children_${id}`, JSON.stringify(updated))
    return newChild
  },

  async update(childId: string, data: Partial<Child>): Promise<Child> {
    const id = getActiveMicroCrecheId()
    const children = await this.list(id)
    const updated = children.map(c => c.id === childId ? { ...c, ...data } : c)
    localStorage.setItem(`children_${id}`, JSON.stringify(updated))
    return updated.find(c => c.id === childId)!
  },

  async delete(childId: string): Promise<void> {
    const id = getActiveMicroCrecheId()
    const children = await this.list(id)
    const updated = children.filter(c => c.id !== childId)
    localStorage.setItem(`children_${id}`, JSON.stringify(updated))
  }
}

// Schedule Events
export const scheduleApi = {
  async list(microCrecheId?: string): Promise<ScheduleEvent[]> {
    const id = microCrecheId || getActiveMicroCrecheId()
    const stored = localStorage.getItem(`schedule_${id}`)
    return stored ? JSON.parse(stored) : []
  },

  async create(data: Omit<ScheduleEvent, 'id'>): Promise<ScheduleEvent> {
    const id = getActiveMicroCrecheId()
    const newEvent = { ...data, id: Date.now().toString(), microCrecheId: id }
    const events = await this.list(id)
    const updated = [...events, newEvent]
    localStorage.setItem(`schedule_${id}`, JSON.stringify(updated))
    return newEvent
  },

  async update(eventId: string, data: Partial<ScheduleEvent>): Promise<ScheduleEvent> {
    const id = getActiveMicroCrecheId()
    const events = await this.list(id)
    const updated = events.map(e => e.id === eventId ? { ...e, ...data } : e)
    localStorage.setItem(`schedule_${id}`, JSON.stringify(updated))
    return updated.find(e => e.id === eventId)!
  },

  async delete(eventId: string): Promise<void> {
    const id = getActiveMicroCrecheId()
    const events = await this.list(id)
    const updated = events.filter(e => e.id !== eventId)
    localStorage.setItem(`schedule_${id}`, JSON.stringify(updated))
  }
}
