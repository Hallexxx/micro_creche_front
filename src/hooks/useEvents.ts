import { useState, useEffect } from 'react'
import { CalendarEvent } from '../components/calendar/CalendarView'
import { addHours, format } from 'date-fns'

const STORAGE_KEY = 'microcreche_events'

// Seed data - événements initiaux
const SEED_EVENTS: CalendarEvent[] = [
  {
    id: '1',
    title: 'Sophie Martin - Service matin',
    start: new Date().toISOString().split('T')[0] + 'T08:00:00',
    end: new Date().toISOString().split('T')[0] + 'T16:00:00',
    type: 'employee',
    color: 'bg-blue-500',
    status: 'confirmed',
    location: 'Salle Bébés',
    notes: 'Éducatrice principale'
  },
  {
    id: '2',
    title: 'Lucas Petit - Présence',
    start: new Date().toISOString().split('T')[0] + 'T08:30:00',
    end: new Date().toISOString().split('T')[0] + 'T16:30:00',
    type: 'child',
    color: 'bg-purple-500',
    status: 'confirmed',
    location: 'Groupe Bébés',
    notes: 'Allergie aux arachides'
  },
  {
    id: '3',
    title: 'Marie Dubois - Service',
    start: new Date().toISOString().split('T')[0] + 'T09:00:00',
    end: new Date().toISOString().split('T')[0] + 'T17:00:00',
    type: 'employee',
    color: 'bg-teal-500',
    status: 'confirmed',
    location: 'Salle Moyens',
    notes: 'Auxiliaire'
  },
  {
    id: '4',
    title: 'Emma Rousseau - Présence',
    start: new Date().toISOString().split('T')[0] + 'T09:00:00',
    end: new Date().toISOString().split('T')[0] + 'T15:00:00',
    type: 'child',
    color: 'bg-pink-500',
    status: 'confirmed',
    location: 'Groupe Moyens'
  }
]

export type EventFormData = {
  title: string
  start: string
  end: string
  type: 'employee' | 'child'
  color: string
  status?: string
  location?: string
  notes?: string
}

export function useEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Charger les événements depuis localStorage au démarrage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setEvents(JSON.parse(stored))
      } catch (e) {
        // Si erreur, utiliser seed data
        setEvents(SEED_EVENTS)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS))
      }
    } else {
      // Première visite : initialiser avec seed data
      setEvents(SEED_EVENTS)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS))
    }
    setIsLoading(false)
  }, [])

  // Sauvegarder dans localStorage à chaque changement
  const saveEvents = (newEvents: CalendarEvent[]) => {
    setEvents(newEvents)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents))
  }

  const addEvent = (eventData: EventFormData): CalendarEvent => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: Date.now().toString()
    }
    saveEvents([...events, newEvent])
    return newEvent
  }

  const updateEvent = (id: string, eventData: Partial<CalendarEvent>) => {
    const updated = events.map(event =>
      event.id === id ? { ...event, ...eventData } : event
    )
    saveEvents(updated)
  }

  const deleteEvent = (id: string) => {
    saveEvents(events.filter(event => event.id !== id))
  }

  const getEvent = (id: string) => {
    return events.find(event => event.id === id)
  }

  // Helper pour créer un événement à partir d'un slot
  const createEventFromSlot = (date: Date, hour: number, type: 'employee' | 'child'): EventFormData => {
    const start = new Date(date)
    start.setHours(hour, 0, 0, 0)
    const end = addHours(start, 2)

    return {
      title: type === 'employee' ? 'Nouveau service' : 'Nouvelle présence',
      start: start.toISOString(),
      end: end.toISOString(),
      type,
      color: type === 'employee' ? 'bg-blue-500' : 'bg-purple-500',
      status: 'confirmed',
      location: '',
      notes: ''
    }
  }

  return {
    events,
    isLoading,
    addEvent,
    updateEvent,
    deleteEvent,
    getEvent,
    createEventFromSlot
  }
}