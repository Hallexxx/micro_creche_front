// Service d'authentification mockable pour démonstration
// En production, ce service communiquerait avec l'API backend

export interface RegistrationData {
  // Compte
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  
  // Micro-crèche (pour employeur)
  microCreche?: {
    name: string
    address: string
    city: string
    postalCode: string
    email: string
    phone: string
    logo?: string
    capacity?: number
    openingHours?: string
  }
  
  // Administratif (pour employeur)
  legalInfo?: {
    legalName: string
    siret?: string
    billingMode: 'monthly' | 'annual'
  }
  
  // Employé (pour invitation)
  invitationToken?: string
  acceptedCGU: boolean
}

export interface InvitationData {
  token: string
  email: string
  microcrecheName: string
  microcrecheId: string
  role: 'ADMIN' | 'EMPLOYE'
  invitedBy: string
  expiresAt: string
}

class AuthService {
  private STORAGE_KEY = 'micro_creche_auth'
  private INVITATIONS_KEY = 'micro_creche_invitations'
  private DRAFT_KEY = 'micro_creche_registration_draft'

  // Sauvegarder le brouillon d'inscription
  saveDraft(data: Partial<RegistrationData>) {
    localStorage.setItem(this.DRAFT_KEY, JSON.stringify({
      ...data,
      savedAt: new Date().toISOString()
    }))
  }

  // Récupérer le brouillon
  getDraft(): Partial<RegistrationData> | null {
    const draft = localStorage.getItem(this.DRAFT_KEY)
    if (!draft) return null
    
    try {
      const parsed = JSON.parse(draft)
      // Ignorer les brouillons de plus de 7 jours
      const savedAt = new Date(parsed.savedAt)
      const now = new Date()
      const daysDiff = (now.getTime() - savedAt.getTime()) / (1000 * 60 * 60 * 24)
      
      if (daysDiff > 7) {
        this.clearDraft()
        return null
      }
      
      return parsed
    } catch {
      return null
    }
  }

  // Effacer le brouillon
  clearDraft() {
    localStorage.removeItem(this.DRAFT_KEY)
  }

  // Inscription employeur
  async registerEmployer(data: RegistrationData): Promise<{ success: boolean; userId: string; microcrecheId: string }> {
    // Simulation délai API
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Validation
    if (!data.email || !data.password || !data.firstName || !data.lastName) {
      throw new Error('Informations de compte manquantes')
    }
    
    if (!data.microCreche?.name || !data.microCreche?.address) {
      throw new Error('Informations de micro-crèche manquantes')
    }
    
    if (!data.acceptedCGU) {
      throw new Error('Vous devez accepter les CGU et CGV')
    }
    
    // Créer l'utilisateur et la micro-crèche (mock)
    const userId = `user_${Date.now()}`
    const microcrecheId = `creche_${Date.now()}`
    
    // Sauvegarder dans localStorage (mock DB)
    const users = JSON.parse(localStorage.getItem('micro_creche_users') || '[]')
    users.push({
      id: userId,
      ...data,
      role: 'ADMIN',
      microcrecheId,
      createdAt: new Date().toISOString()
    })
    localStorage.setItem('micro_creche_users', JSON.stringify(users))
    
    // Effacer le brouillon
    this.clearDraft()
    
    return { success: true, userId, microcrecheId }
  }

  // Inscription employé
  async registerEmployee(data: RegistrationData): Promise<{ success: boolean; userId: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (!data.email || !data.password || !data.firstName || !data.lastName) {
      throw new Error('Informations manquantes')
    }
    
    if (!data.acceptedCGU) {
      throw new Error('Vous devez accepter les CGU')
    }
    
    const userId = `user_${Date.now()}`
    
    // Si invitation, valider le token
    let microcrecheId = 'default-creche'
    let role = 'EMPLOYE'
    
    if (data.invitationToken) {
      const invitation = this.getInvitation(data.invitationToken)
      if (!invitation) {
        throw new Error('Invitation invalide ou expirée')
      }
      microcrecheId = invitation.microcrecheId
      role = invitation.role
      
      // Marquer l'invitation comme utilisée
      this.markInvitationAsUsed(data.invitationToken)
    }
    
    const users = JSON.parse(localStorage.getItem('micro_creche_users') || '[]')
    users.push({
      id: userId,
      ...data,
      role,
      microcrecheId,
      createdAt: new Date().toISOString()
    })
    localStorage.setItem('micro_creche_users', JSON.stringify(users))
    
    return { success: true, userId }
  }

  // Gérer les invitations (mock)
  createInvitation(email: string, microcrecheName: string, microcrecheId: string, role: 'ADMIN' | 'EMPLOYE', invitedBy: string): InvitationData {
    const token = `inv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 jours
    
    const invitation: InvitationData = {
      token,
      email,
      microcrecheName,
      microcrecheId,
      role,
      invitedBy,
      expiresAt
    }
    
    const invitations = this.getInvitations()
    invitations.push(invitation)
    localStorage.setItem(this.INVITATIONS_KEY, JSON.stringify(invitations))
    
    return invitation
  }

  getInvitation(token: string): InvitationData | null {
    const invitations = this.getInvitations()
    const invitation = invitations.find(inv => inv.token === token)
    
    if (!invitation) return null
    
    // Vérifier expiration
    if (new Date(invitation.expiresAt) < new Date()) {
      return null
    }
    
    return invitation
  }

  private getInvitations(): InvitationData[] {
    const data = localStorage.getItem(this.INVITATIONS_KEY)
    return data ? JSON.parse(data) : []
  }

  private markInvitationAsUsed(token: string) {
    const invitations = this.getInvitations()
    const filtered = invitations.filter(inv => inv.token !== token)
    localStorage.setItem(this.INVITATIONS_KEY, JSON.stringify(filtered))
  }

  // Mot de passe oublié
  async resetPassword(email: string): Promise<{ success: boolean }> {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock : toujours succès
    console.log('Reset password email sent to:', email)
    
    return { success: true }
  }
}

export const authService = new AuthService()
