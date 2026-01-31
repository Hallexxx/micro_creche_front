import { useState, useEffect } from 'react'
import { lumi } from '../lib/lumi'
import { ScheduleEvent } from '../data/mockData'

interface UseScheduleOptions {
  filter?: Record<string, any>
  sort?: Record<string, 1 | -1>
  limit?: number
  skip?: number
}

export function useSchedule() {
  const [events, setEvents] = useState<ScheduleEvent[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchEvents = async (options?: UseScheduleOptions) => {
    setLoading(true)
    setError(null)
    try {
      const { list } = await lumi.entities.schedule_events.list({
        filter: options?.filter || {},
        sort: options?.sort || { start: 1 },
        limit: options?.limit,
        skip: options?.skip
      })
      
      // Transform database records to match ScheduleEvent format
      const transformedEvents = list.map((event: any) => ({
        id: event._id,
        userId: event.userId,
        childId: event.childId,
        start: event.start,
        end: event.end,
        type: event.type,
        status: event.status,
        location: event.location,
        notes: event.notes,
        color: event.color
      }))
      
      setEvents(transformedEvents)
      console.log('Events fetched:', transformedEvents.length)
    } catch (err) {
      console.error('Fetch events failed:', err)
      setError('Erreur lors du chargement des événements')
    } finally {
      setLoading(false)
    }
  }

  const createEvent = async (eventData: Omit<ScheduleEvent, 'id'>) => {
    try {
      const newEvent = await lumi.entities.schedule_events.create({
        ...eventData,
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      console.log('Event created:', newEvent)
      await fetchEvents()
      return newEvent
    } catch (err) {
      console.error('Create event failed:', err)
      throw err
    }
  }

  const updateEvent = async (id: string, updates: Partial<ScheduleEvent>) => {
    if (typeof id !== 'string') {
      throw new Error('ID must be a string')
    }
    
    try {
      const updated = await lumi.entities.schedule_events.update(id, {
        ...updates,
        updatedAt: new Date().toISOString()
      })
      console.log('Event updated:', updated)
      await fetchEvents()
      return updated
    } catch (err) {
      console.error('Update event failed:', err)
      throw err
    }
  }

  const deleteEvent = async (id: string) => {
    if (typeof id !== 'string' || id === '[object Object]') {
      throw new Error('Invalid ID: must be a string, not an object')
    }
    
    try {
      await lumi.entities.schedule_events.delete(id)
      console.log('Event deleted:', id)
      await fetchEvents()
    } catch (err) {
      console.error('Delete event failed:', err)
      throw err
    }
  }

  return {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent
  }
}

export function useEmployees() {
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchEmployees = async () => {
    setLoading(true)
    try {
      const { list } = await lumi.entities.employees.list({
        sort: { firstName: 1 }
      })
      setEmployees(list)
      console.log('Employees fetched:', list.length)
    } catch (err) {
      console.error('Fetch employees failed:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  return { employees, loading, fetchEmployees }
}

export function useChildren() {
  const [children, setChildren] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchChildren = async () => {
    setLoading(true)
    try {
      const { list } = await lumi.entities.children.list({
        sort: { firstName: 1 }
      })
      setChildren(list)
      console.log('Children fetched:', list.length)
    } catch (err) {
      console.error('Fetch children failed:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchChildren()
  }, [])

  return { children, loading, fetchChildren }
}

export function useGroups() {
  const [groups, setGroups] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const fetchGroups = async () => {
    setLoading(true)
    try {
      const { list } = await lumi.entities.groups.list({
        sort: { name: 1 }
      })
      setGroups(list)
      console.log('Groups fetched:', list.length)
    } catch (err) {
      console.error('Fetch groups failed:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGroups()
  }, [])

  return { groups, loading, fetchGroups }
}
