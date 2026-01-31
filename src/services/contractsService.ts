// Service mock pour la gestion des contrats et signatures électroniques
export interface Contract {
  id: string
  title: string
  type: 'CDI' | 'CDD' | 'Stage' | 'Autre'
  employeeId: string
  employeeName: string
  employeeEmail: string
  microCrecheId: string
  microCrecheName: string
  status: 'draft' | 'sent' | 'viewed' | 'signed' | 'rejected'
  fileUrl: string
  createdAt: string
  sentAt?: string
  viewedAt?: string
  signedAt?: string
  signatories: Signatory[]
  auditTrail: AuditEvent[]
}

export interface Signatory {
  id: string
  name: string
  email: string
  role: 'employer' | 'employee'
  status: 'pending' | 'signed'
  signedAt?: string
  signatureData?: string // base64 image
}

export interface AuditEvent {
  id: string
  type: 'created' | 'sent' | 'viewed' | 'signed' | 'rejected' | 'modified'
  timestamp: string
  actor: string
  details: string
}

const CONTRACTS_KEY = 'micro_creche_contracts'

// Mock contracts
const mockContracts: Contract[] = [
  {
    id: 'contract-001',
    title: 'Contrat CDI - Sophie Martin',
    type: 'CDI',
    employeeId: 'emp-001',
    employeeName: 'Sophie Martin',
    employeeEmail: 'sophie.martin@example.com',
    microCrecheId: 'creche-001',
    microCrecheName: 'Les Petits Loups',
    status: 'sent',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    signatories: [
      {
        id: 'sig-001',
        name: 'Marie Dubois',
        email: 'marie.dubois@example.com',
        role: 'employer',
        status: 'signed',
        signedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'sig-002',
        name: 'Sophie Martin',
        email: 'sophie.martin@example.com',
        role: 'employee',
        status: 'pending'
      }
    ],
    auditTrail: [
      {
        id: 'audit-001',
        type: 'created',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Marie Dubois',
        details: 'Contrat créé'
      },
      {
        id: 'audit-002',
        type: 'sent',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Marie Dubois',
        details: 'Contrat envoyé à Sophie Martin'
      }
    ]
  },
  {
    id: 'contract-002',
    title: 'Contrat CDI - Thomas Rousseau',
    type: 'CDI',
    employeeId: 'emp-002',
    employeeName: 'Thomas Rousseau',
    employeeEmail: 'thomas.rousseau@example.com',
    microCrecheId: 'creche-001',
    microCrecheName: 'Les Petits Loups',
    status: 'signed',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    sentAt: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString(),
    viewedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    signedAt: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString(),
    signatories: [
      {
        id: 'sig-003',
        name: 'Marie Dubois',
        email: 'marie.dubois@example.com',
        role: 'employer',
        status: 'signed',
        signedAt: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'sig-004',
        name: 'Thomas Rousseau',
        email: 'thomas.rousseau@example.com',
        role: 'employee',
        status: 'signed',
        signedAt: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString()
      }
    ],
    auditTrail: [
      {
        id: 'audit-003',
        type: 'created',
        timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Marie Dubois',
        details: 'Contrat créé'
      },
      {
        id: 'audit-004',
        type: 'sent',
        timestamp: new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Marie Dubois',
        details: 'Contrat envoyé à Thomas Rousseau'
      },
      {
        id: 'audit-005',
        type: 'viewed',
        timestamp: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Thomas Rousseau',
        details: 'Contrat consulté'
      },
      {
        id: 'audit-006',
        type: 'signed',
        timestamp: new Date(Date.now() - 27 * 24 * 60 * 60 * 1000).toISOString(),
        actor: 'Thomas Rousseau',
        details: 'Contrat signé'
      }
    ]
  }
]

function getContracts(): Contract[] {
  const stored = localStorage.getItem(CONTRACTS_KEY)
  return stored ? JSON.parse(stored) : mockContracts
}

function saveContracts(contracts: Contract[]) {
  localStorage.setItem(CONTRACTS_KEY, JSON.stringify(contracts))
}

export const contractsService = {
  // Liste des contrats
  list: async (filters?: {
    employeeId?: string
    status?: Contract['status']
    microCrecheId?: string
  }): Promise<Contract[]> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    let contracts = getContracts()
    
    if (filters?.employeeId) {
      contracts = contracts.filter(c => c.employeeId === filters.employeeId)
    }
    if (filters?.status) {
      contracts = contracts.filter(c => c.status === filters.status)
    }
    if (filters?.microCrecheId) {
      contracts = contracts.filter(c => c.microCrecheId === filters.microCrecheId)
    }
    
    return contracts.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  },

  // Récupérer un contrat
  get: async (id: string): Promise<Contract | null> => {
    await new Promise(resolve => setTimeout(resolve, 400))
    const contracts = getContracts()
    return contracts.find(c => c.id === id) || null
  },

  // Marquer comme vu
  markAsViewed: async (id: string, actorName: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const contracts = getContracts()
    const contract = contracts.find(c => c.id === id)
    
    if (contract && contract.status === 'sent') {
      contract.status = 'viewed'
      contract.viewedAt = new Date().toISOString()
      contract.auditTrail.push({
        id: `audit-${Date.now()}`,
        type: 'viewed',
        timestamp: new Date().toISOString(),
        actor: actorName,
        details: 'Contrat consulté'
      })
      saveContracts(contracts)
    }
  },

  // Signer un contrat
  sign: async (id: string, data: {
    signatoryId: string
    signatureData: string
    actorName: string
  }): Promise<{ success: boolean; message?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const contracts = getContracts()
    const contract = contracts.find(c => c.id === id)
    
    if (!contract) {
      return { success: false, message: 'Contrat non trouvé' }
    }
    
    const signatory = contract.signatories.find(s => s.id === data.signatoryId)
    if (!signatory) {
      return { success: false, message: 'Signataire non trouvé' }
    }
    
    signatory.status = 'signed'
    signatory.signedAt = new Date().toISOString()
    signatory.signatureData = data.signatureData
    
    // Vérifier si tous ont signé
    const allSigned = contract.signatories.every(s => s.status === 'signed')
    if (allSigned) {
      contract.status = 'signed'
      contract.signedAt = new Date().toISOString()
    } else {
      contract.status = 'viewed'
    }
    
    contract.auditTrail.push({
      id: `audit-${Date.now()}`,
      type: 'signed',
      timestamp: new Date().toISOString(),
      actor: data.actorName,
      details: 'Signature électronique apposée'
    })
    
    saveContracts(contracts)
    return { success: true }
  },

  // Télécharger un contrat
  download: async (id: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const contract = getContracts().find(c => c.id === id)
    return contract?.fileUrl || ''
  }
}
