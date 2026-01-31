// Service de gestion des documents (mockable avec localStorage)

export interface Document {
  id: string
  title: string
  type: 'fiche_paie' | 'contrat' | 'avenant' | 'certificat' | 'facture' | 'autre'
  tags: string[]
  date: string
  ownerType: 'employee' | 'child' | 'microcreche' | 'me' | 'global'
  ownerId?: string
  fileName: string
  fileSize: number
  mimeType: string
  fileUrl: string
  visibility: 'employee' | 'admin' | 'parents'
  uploadedBy: string
  createdAt: string
  microCrecheId: string
}

const STORAGE_KEY = 'microcreche_documents'

// Charger les documents depuis localStorage
const loadDocuments = (): Document[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  return getInitialDocuments()
}

// Sauvegarder les documents dans localStorage
const saveDocuments = (documents: Document[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documents))
}

// Documents initiaux (seed)
const getInitialDocuments = (): Document[] => {
  return [
    {
      id: 'doc-1',
      title: 'Fiche de paie Janvier 2025',
      type: 'fiche_paie',
      tags: ['paie', '2025', 'janvier'],
      date: '2025-01-31',
      ownerType: 'employee',
      ownerId: 'emp-1',
      fileName: 'fiche_paie_janvier_2025.pdf',
      fileSize: 245000,
      mimeType: 'application/pdf',
      fileUrl: 'https://via.placeholder.com/800x1000/1E63FF/FFFFFF?text=Fiche+Paie',
      visibility: 'employee',
      uploadedBy: 'admin-1',
      createdAt: '2025-01-31T10:00:00Z',
      microCrecheId: 'mc-1'
    },
    {
      id: 'doc-2',
      title: 'Contrat CDI - Marie Dupont',
      type: 'contrat',
      tags: ['contrat', 'cdi'],
      date: '2024-09-01',
      ownerType: 'employee',
      ownerId: 'emp-1',
      fileName: 'contrat_marie_dupont.pdf',
      fileSize: 520000,
      mimeType: 'application/pdf',
      fileUrl: 'https://via.placeholder.com/800x1000/6EA8FF/FFFFFF?text=Contrat',
      visibility: 'admin',
      uploadedBy: 'admin-1',
      createdAt: '2024-09-01T09:00:00Z',
      microCrecheId: 'mc-1'
    },
    {
      id: 'doc-3',
      title: 'Certificat médical - Lucas Martin',
      type: 'certificat',
      tags: ['médical', 'vaccins'],
      date: '2025-01-15',
      ownerType: 'child',
      ownerId: 'child-1',
      fileName: 'certificat_lucas.pdf',
      fileSize: 180000,
      mimeType: 'application/pdf',
      fileUrl: 'https://via.placeholder.com/800x1000/34D399/FFFFFF?text=Certificat',
      visibility: 'parents',
      uploadedBy: 'admin-1',
      createdAt: '2025-01-15T14:30:00Z',
      microCrecheId: 'mc-1'
    },
    {
      id: 'doc-4',
      title: 'Règlement intérieur 2025',
      type: 'autre',
      tags: ['règlement', 'interne'],
      date: '2025-01-01',
      ownerType: 'microcreche',
      ownerId: 'mc-1',
      fileName: 'reglement_interieur.pdf',
      fileSize: 1200000,
      mimeType: 'application/pdf',
      fileUrl: 'https://via.placeholder.com/800x1000/F59E0B/FFFFFF?text=Reglement',
      visibility: 'admin',
      uploadedBy: 'admin-1',
      createdAt: '2025-01-01T08:00:00Z',
      microCrecheId: 'mc-1'
    }
  ]
}

// Initialiser si vide
if (!localStorage.getItem(STORAGE_KEY)) {
  saveDocuments(getInitialDocuments())
}

export interface DocumentFilters {
  search?: string
  type?: string
  ownerType?: string
  ownerId?: string
  microCrecheId?: string
  startDate?: string
  endDate?: string
}

export const documentsService = {
  // Lister les documents avec filtres
  async listDocuments(filters: DocumentFilters = {}): Promise<Document[]> {
    await new Promise(resolve => setTimeout(resolve, 300)) // Simulate API delay
    
    let documents = loadDocuments()
    
    // Filtrer par recherche
    if (filters.search) {
      const query = filters.search.toLowerCase()
      documents = documents.filter(d => 
        d.title.toLowerCase().includes(query) ||
        d.tags.some(tag => tag.toLowerCase().includes(query)) ||
        d.fileName.toLowerCase().includes(query)
      )
    }
    
    // Filtrer par type
    if (filters.type && filters.type !== 'all') {
      documents = documents.filter(d => d.type === filters.type)
    }
    
    // Filtrer par ownerType
    if (filters.ownerType && filters.ownerType !== 'all') {
      documents = documents.filter(d => d.ownerType === filters.ownerType)
    }
    
    // Filtrer par ownerId
    if (filters.ownerId) {
      documents = documents.filter(d => d.ownerId === filters.ownerId)
    }
    
    // Filtrer par microCrecheId
    if (filters.microCrecheId) {
      documents = documents.filter(d => d.microCrecheId === filters.microCrecheId)
    }
    
    // Filtrer par date
    if (filters.startDate) {
      documents = documents.filter(d => d.date >= filters.startDate!)
    }
    if (filters.endDate) {
      documents = documents.filter(d => d.date <= filters.endDate!)
    }
    
    // Trier par date décroissante
    return documents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  },
  
  // Uploader un document
  async uploadDocument(file: File, metadata: Partial<Document>): Promise<Document> {
    await new Promise(resolve => setTimeout(resolve, 800)) // Simulate upload
    
    const documents = loadDocuments()
    
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      title: metadata.title || file.name,
      type: metadata.type || 'autre',
      tags: metadata.tags || [],
      date: metadata.date || new Date().toISOString().split('T')[0],
      ownerType: metadata.ownerType || 'global',
      ownerId: metadata.ownerId,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
      fileUrl: URL.createObjectURL(file), // Mock URL
      visibility: metadata.visibility || 'admin',
      uploadedBy: metadata.uploadedBy || 'current-user',
      createdAt: new Date().toISOString(),
      microCrecheId: metadata.microCrecheId || 'mc-1'
    }
    
    documents.push(newDoc)
    saveDocuments(documents)
    
    return newDoc
  },
  
  // Mettre à jour un document
  async updateDocument(id: string, patch: Partial<Document>): Promise<Document> {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const documents = loadDocuments()
    const index = documents.findIndex(d => d.id === id)
    
    if (index === -1) {
      throw new Error('Document non trouvé')
    }
    
    documents[index] = { ...documents[index], ...patch }
    saveDocuments(documents)
    
    return documents[index]
  },
  
  // Supprimer un document
  async deleteDocument(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const documents = loadDocuments()
    const filtered = documents.filter(d => d.id !== id)
    saveDocuments(filtered)
  },
  
  // Obtenir un document par ID
  async getDocument(id: string): Promise<Document | null> {
    const documents = loadDocuments()
    return documents.find(d => d.id === id) || null
  }
}
