import { lumi } from '../lib/lumi'

// Script d'initialisation de la base de données avec des données d'exemple

export const initializeDatabase = async () => {
  try {
    console.log('🚀 Initialisation de la base de données...')

    // 1. Créer les groupes
    console.log('📦 Création des groupes...')
    const group1 = await lumi.entities.groups.create({
      name: 'Bébés',
      ageRange: '3-12 mois',
      capacity: 5,
      color: 'bg-pink-500',
      creator: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })

    const group2 = await lumi.entities.groups.create({
      name: 'Moyens/Grands',
      ageRange: '1-3 ans',
      capacity: 10,
      color: 'bg-purple-500',
      creator: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })

    console.log('✅ Groupes créés:', group1._id, group2._id)

    // 2. Créer les employés
    console.log('👥 Création des employés...')
    const employees = [
      {
        firstName: 'Sophie',
        lastName: 'Chevalier',
        email: 'sophie.chevalier@microcreche.fr',
        phone: '06 12 34 56 78',
        role: 'ADMIN',
        position: 'Directrice',
        contractType: 'CDI',
        startDate: '2020-09-01T00:00:00.000Z',
        address: '12 Rue de la Paix, 75001 Paris',
        microcrecheId: 'mc1',
        color: 'bg-blue-500',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Marie',
        lastName: 'Dubois',
        email: 'marie.dubois@microcreche.fr',
        phone: '06 23 45 67 89',
        role: 'EMPLOYE',
        position: 'Auxiliaire petite enfance',
        contractType: 'CDI',
        startDate: '2021-03-15T00:00:00.000Z',
        address: '45 Avenue Victor Hugo, 75016 Paris',
        microcrecheId: 'mc1',
        color: 'bg-green-500',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Lucas',
        lastName: 'Martin',
        email: 'lucas.martin@microcreche.fr',
        phone: '06 34 56 78 90',
        role: 'EMPLOYE',
        position: 'Éducateur jeunes enfants',
        contractType: 'CDI',
        startDate: '2019-11-01T00:00:00.000Z',
        address: '78 Boulevard Saint-Germain, 75005 Paris',
        microcrecheId: 'mc1',
        color: 'bg-indigo-500',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Camille',
        lastName: 'Rousseau',
        email: 'camille.rousseau@microcreche.fr',
        phone: '06 45 67 89 01',
        role: 'EMPLOYE',
        position: 'Auxiliaire petite enfance',
        contractType: 'CDD',
        startDate: '2023-01-10T00:00:00.000Z',
        address: '23 Rue du Commerce, 75015 Paris',
        microcrecheId: 'mc1',
        color: 'bg-orange-500',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    const createdEmployees = []
    for (const emp of employees) {
      const created = await lumi.entities.employees.create(emp)
      createdEmployees.push(created)
    }
    console.log(`✅ ${createdEmployees.length} employés créés`)

    // 3. Créer les enfants
    console.log('👶 Création des enfants...')
    const childrenData = [
      {
        firstName: 'Léa',
        lastName: 'Moreau',
        birthDate: '2023-01-15T00:00:00.000Z',
        groupId: group1._id,
        guardians: ['Anna Moreau', 'Pierre Moreau'],
        allergies: 'Arachides',
        notes: 'Sieste vers 13h',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Noah',
        lastName: 'Lefebvre',
        birthDate: '2022-06-20T00:00:00.000Z',
        groupId: group2._id,
        guardians: ['Julie Lefebvre', 'Marc Lefebvre'],
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Emma',
        lastName: 'Laurent',
        birthDate: '2023-03-10T00:00:00.000Z',
        groupId: group1._id,
        guardians: ['Sophie Laurent'],
        notes: 'Dort peu le matin',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Louis',
        lastName: 'Bernard',
        birthDate: '2021-11-05T00:00:00.000Z',
        groupId: group2._id,
        guardians: ['Claire Bernard', 'Thomas Bernard'],
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        firstName: 'Chloé',
        lastName: 'Petit',
        birthDate: '2022-09-18T00:00:00.000Z',
        groupId: group2._id,
        guardians: ['Isabelle Petit'],
        allergies: 'Lactose',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    const createdChildren = []
    for (const child of childrenData) {
      const created = await lumi.entities.children.create(child)
      createdChildren.push(created)
    }
    console.log(`✅ ${createdChildren.length} enfants créés`)

    // 4. Créer des événements de planning
    console.log('📅 Création des événements de planning...')
    
    // Helper pour générer des dates
    const getDateForDay = (dayOffset: number, hour: number, minute: number = 0) => {
      const date = new Date()
      const currentDay = date.getDay()
      const monday = new Date(date)
      monday.setDate(date.getDate() - currentDay + (currentDay === 0 ? -6 : 1))
      monday.setDate(monday.getDate() + dayOffset)
      monday.setHours(hour, minute, 0, 0)
      return monday.toISOString()
    }

    // Événements employés (quelques exemples pour la semaine)
    const employeeEvents = [
      {
        userId: createdEmployees[0]._id,
        start: getDateForDay(0, 8, 0),
        end: getDateForDay(0, 18, 0),
        type: 'shift',
        status: 'confirmed',
        location: 'Bureau + Salle principale',
        notes: 'Réunion administrative 14h',
        color: 'bg-gradient-to-br from-blue-500 to-blue-600',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        userId: createdEmployees[1]._id,
        start: getDateForDay(0, 9, 0),
        end: getDateForDay(0, 17, 0),
        type: 'shift',
        status: 'confirmed',
        location: 'Salle Bébés',
        color: 'bg-gradient-to-br from-green-500 to-green-600',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        userId: createdEmployees[2]._id,
        start: getDateForDay(0, 8, 30),
        end: getDateForDay(0, 16, 30),
        type: 'shift',
        status: 'confirmed',
        location: 'Salle Moyens/Grands',
        color: 'bg-gradient-to-br from-indigo-500 to-indigo-600',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    for (const event of employeeEvents) {
      await lumi.entities.schedule_events.create(event)
    }

    // Événements enfants
    const childrenEvents = [
      {
        childId: createdChildren[0]._id,
        start: getDateForDay(0, 8, 30),
        end: getDateForDay(0, 17, 0),
        type: 'presence',
        status: 'confirmed',
        location: 'Groupe Bébés',
        notes: 'Sieste 13h-15h',
        color: 'bg-gradient-to-br from-pink-500 to-pink-600',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        childId: createdChildren[1]._id,
        start: getDateForDay(0, 9, 0),
        end: getDateForDay(0, 18, 0),
        type: 'presence',
        status: 'confirmed',
        location: 'Groupe Moyens/Grands',
        color: 'bg-gradient-to-br from-purple-500 to-purple-600',
        creator: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]

    for (const event of childrenEvents) {
      await lumi.entities.schedule_events.create(event)
    }

    console.log(`✅ ${employeeEvents.length + childrenEvents.length} événements créés`)
    console.log('✨ Base de données initialisée avec succès!')

    return {
      groups: [group1, group2],
      employees: createdEmployees,
      children: createdChildren,
      eventsCount: employeeEvents.length + childrenEvents.length
    }
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error)
    throw error
  }
}
