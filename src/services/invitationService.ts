// Service mock pour la gestion des invitations employés
export interface Invitation {
  id: string
  token: string
  email: string
  firstName?: string
  lastName?: string
  role: string
  microCrecheId: string
  microCrecheName: string
  microCrecheLogo?: string
  status: 'pending' | 'accepted' | 'expired'
  createdAt: string
  expiresAt: string
}

const INVITATIONS_KEY = 'micro_creche_invitations'

// Mock invitations
const mockInvitations: Invitation[] = [
  {
    id: 'inv-001',
    token: 'demo-token-123',
    email: 'nouvel.employe@example.com',
    role: 'Éducateur/Éducatrice',
    microCrecheId: 'creche-001',
    microCrecheName: 'Les Petits Loups',
    microCrecheLogo: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=200',
    status: 'pending',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  }
]

function getInvitations(): Invitation[] {
  const stored = localStorage.getItem(INVITATIONS_KEY)
  return stored ? JSON.parse(stored) : mockInvitations
}

function saveInvitations(invitations: Invitation[]) {
  localStorage.setItem(INVITATIONS_KEY, JSON.stringify(invitations))
}

export const invitationService = {
  // Vérifier un token d'invitation
  verifyToken: async (token: string): Promise<Invitation | null> => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const invitations = getInvitations()
    const invitation = invitations.find(inv => inv.token === token)
    
    if (!invitation) return null
    if (invitation.status !== 'pending') return null
    if (new Date(invitation.expiresAt) < new Date()) {
      invitation.status = 'expired'
      saveInvitations(invitations)
      return null
    }
    
    return invitation
  },

  // Accepter une invitation
  acceptInvitation: async (token: string, userData: {
    firstName: string
    lastName: string
    phone: string
    password: string
  }): Promise<{ success: boolean; message?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const invitations = getInvitations()
    const invitation = invitations.find(inv => inv.token === token)
    
    if (!invitation) {
      return { success: false, message: 'Invitation non trouvée' }
    }
    
    invitation.status = 'accepted'
    invitation.firstName = userData.firstName
    invitation.lastName = userData.lastName
    saveInvitations(invitations)
    
    return { success: true }
  },

  // Créer une nouvelle invitation (admin)
  createInvitation: async (data: {
    email: string
    role: string
    microCrecheId: string
    microCrecheName: string
  }): Promise<Invitation> => {
    await new Promise(resolve => setTimeout(resolve, 600))
    const invitations = getInvitations()
    
    const newInvitation: Invitation = {
      id: `inv-${Date.now()}`,
      token: `token-${Math.random().toString(36).substr(2, 9)}`,
      email: data.email,
      role: data.role,
      microCrecheId: data.microCrecheId,
      microCrecheName: data.microCrecheName,
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }
    
    invitations.push(newInvitation)
    saveInvitations(invitations)
    
    return newInvitation
  }
}
