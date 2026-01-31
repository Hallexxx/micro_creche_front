// Service pour le chat support et le chatbot

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
}

export interface SupportTicket {
  id: string
  subject: string
  message: string
  email: string
  status: 'open' | 'resolved'
  createdAt: string
  attachments?: string[]
}

// FAQ pour le chatbot
const FAQ = [
  {
    keywords: ['planning', 'calendrier', 'horaire'],
    response: '📅 Pour gérer votre planning, rendez-vous dans la section "Planning" du menu. Vous pouvez créer, modifier et supprimer des événements en quelques clics. Les administrateurs peuvent gérer tous les plannings, tandis que les employés voient uniquement leur planning personnel.'
  },
  {
    keywords: ['document', 'facture', 'fiche de paie', 'attestation'],
    response: '📄 La gestion des documents se trouve dans le menu "Documents". Vous pouvez créer des factures, fiches de paie et attestations à partir de templates professionnels. Les documents créés sont automatiquement sauvegardés et peuvent être exportés en PDF.'
  },
  {
    keywords: ['employé', 'ajouter', 'invitation'],
    response: '👥 Pour ajouter un employé, allez dans "Employés" > "Inviter un employé". Vous pouvez envoyer une invitation par email avec un lien sécurisé. L\'employé pourra alors créer son compte et rejoindre votre micro-crèche.'
  },
  {
    keywords: ['enfant', 'inscription'],
    response: '👶 Pour inscrire un enfant, rendez-vous dans "Enfants" > "Ajouter un enfant". Renseignez les informations de l\'enfant et de ses parents/tuteurs légaux. Vous pourrez ensuite gérer sa présence dans le planning.'
  },
  {
    keywords: ['mot de passe', 'connexion', 'login'],
    response: '🔐 Si vous avez oublié votre mot de passe, cliquez sur "Mot de passe oublié" sur la page de connexion. Vous recevrez un email avec un lien pour réinitialiser votre mot de passe.'
  },
  {
    keywords: ['tarif', 'prix', 'abonnement', 'facturation'],
    response: '💰 Pour consulter nos tarifs et formules d\'abonnement, rendez-vous sur la page "Tarifs". Nous proposons des formules adaptées à la taille de votre structure avec un essai gratuit de 14 jours.'
  },
  {
    keywords: ['aide', 'support', 'contact', 'problème'],
    response: '💬 Notre équipe support est là pour vous aider ! Vous pouvez nous contacter directement via cet onglet "Support" ou par email à support@microcreche.app. Nous répondons généralement sous 24h.'
  },
  {
    keywords: ['admin', 'administrateur', 'droits', 'permission'],
    response: '👑 Les administrateurs ont accès à toutes les fonctionnalités : gestion des employés, des enfants, des plannings et des documents. Les employés ont un accès limité à leur propre planning et profil. Les permissions peuvent être configurées dans les paramètres.'
  },
  {
    keywords: ['micro-crèche', 'établissement', 'création'],
    response: '🏠 Pour créer votre micro-crèche, utilisez le parcours d\'inscription employeur. Vous pourrez renseigner toutes les informations de votre établissement : nom, adresse, capacité, horaires, etc.'
  },
  {
    keywords: ['export', 'pdf', 'imprimer'],
    response: '📤 Vous pouvez exporter vos documents en PDF depuis la page de visualisation. Cliquez sur "Exporter en PDF" ou utilisez la fonction d\'impression de votre navigateur (Ctrl+P / Cmd+P).'
  }
]

class ChatService {
  private MESSAGES_KEY = 'micro_creche_chat_messages'
  private TICKETS_KEY = 'micro_creche_support_tickets'
  private AGENT_ONLINE = true // Mock: agent toujours en ligne

  // Récupérer l'historique des messages
  getMessages(): ChatMessage[] {
    const data = localStorage.getItem(this.MESSAGES_KEY)
    return data ? JSON.parse(data) : []
  }

  // Ajouter un message utilisateur
  addUserMessage(content: string): ChatMessage {
    const message: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    }

    const messages = this.getMessages()
    messages.push(message)
    localStorage.setItem(this.MESSAGES_KEY, JSON.stringify(messages))

    return message
  }

  // Générer une réponse du chatbot
  async generateBotResponse(userMessage: string): Promise<ChatMessage> {
    // Simulation délai
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000))

    const messageLower = userMessage.toLowerCase()
    
    // Chercher dans la FAQ
    let response = '🤔 Je ne suis pas sûr de comprendre votre question. Pourriez-vous la reformuler ? Ou passez à l\'onglet "Support" pour contacter directement notre équipe.'

    for (const faq of FAQ) {
      if (faq.keywords.some(keyword => messageLower.includes(keyword))) {
        response = faq.response
        break
      }
    }

    // Messages de bienvenue
    if (messageLower.includes('bonjour') || messageLower.includes('salut') || messageLower.includes('hello')) {
      response = '👋 Bonjour ! Je suis l\'assistant virtuel de Micro-Crèche SaaS. Comment puis-je vous aider aujourd\'hui ? Vous pouvez me poser des questions sur le planning, les documents, la gestion des employés ou des enfants.'
    }

    // Remerciements
    if (messageLower.includes('merci') || messageLower.includes('thanks')) {
      response = '😊 De rien ! N\'hésitez pas si vous avez d\'autres questions. Bonne journée !'
    }

    const botMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString()
    }

    const messages = this.getMessages()
    messages.push(botMessage)
    localStorage.setItem(this.MESSAGES_KEY, JSON.stringify(messages))

    return botMessage
  }

  // Vérifier si un agent est en ligne
  isAgentOnline(): boolean {
    return this.AGENT_ONLINE
  }

  // Créer un ticket de support
  async createSupportTicket(data: {
    subject: string
    message: string
    email: string
    attachments?: string[]
  }): Promise<SupportTicket> {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const ticket: SupportTicket = {
      id: `ticket_${Date.now()}`,
      ...data,
      status: 'open',
      createdAt: new Date().toISOString()
    }

    const tickets = this.getSupportTickets()
    tickets.push(ticket)
    localStorage.setItem(this.TICKETS_KEY, JSON.stringify(tickets))

    console.log('Support ticket created:', ticket)

    return ticket
  }

  // Récupérer tous les tickets
  getSupportTickets(): SupportTicket[] {
    const data = localStorage.getItem(this.TICKETS_KEY)
    return data ? JSON.parse(data) : []
  }

  // Effacer l'historique des messages
  clearMessages() {
    localStorage.removeItem(this.MESSAGES_KEY)
  }
}

export const chatService = new ChatService()
