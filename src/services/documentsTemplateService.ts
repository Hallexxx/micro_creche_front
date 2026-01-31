import { DocumentData, DocumentTemplate, TemplateData } from '../types/document'

// Templates de documents prédéfinis
export const documentTemplates: TemplateData[] = [
  {
    id: 'invoice',
    name: 'Facture',
    description: 'Facture professionnelle pour prestations ou services',
    icon: '📄',
    defaultContent: `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 40px;">
          <div>
            <h1 style="color: #1E63FF; margin: 0;">FACTURE</h1>
            <p style="margin: 5px 0;">N° {{invoiceNumber}}</p>
            <p style="margin: 5px 0;">Date : {{date}}</p>
          </div>
          <div style="text-align: right;">
            <img src="{{logo}}" alt="Logo" style="max-width: 150px; height: auto;" />
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-bottom: 40px;">
          <div>
            <h3 style="margin-bottom: 10px;">De :</h3>
            <p style="margin: 3px 0;"><strong>{{microcrecheName}}</strong></p>
            <p style="margin: 3px 0;">{{microcrecheAddress}}</p>
            <p style="margin: 3px 0;">{{microcrecheCity}}</p>
            <p style="margin: 3px 0;">SIRET : {{siret}}</p>
          </div>
          <div>
            <h3 style="margin-bottom: 10px;">À :</h3>
            <p style="margin: 3px 0;"><strong>{{clientName}}</strong></p>
            <p style="margin: 3px 0;">{{clientAddress}}</p>
            <p style="margin: 3px 0;">{{clientCity}}</p>
          </div>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <thead>
            <tr style="background-color: #F5F8FF;">
              <th style="padding: 12px; text-align: left; border-bottom: 2px solid #1E63FF;">Description</th>
              <th style="padding: 12px; text-align: center; border-bottom: 2px solid #1E63FF;">Quantité</th>
              <th style="padding: 12px; text-align: right; border-bottom: 2px solid #1E63FF;">Prix unitaire</th>
              <th style="padding: 12px; text-align: right; border-bottom: 2px solid #1E63FF;">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #ddd;">{{itemDescription}}</td>
              <td style="padding: 12px; text-align: center; border-bottom: 1px solid #ddd;">{{itemQuantity}}</td>
              <td style="padding: 12px; text-align: right; border-bottom: 1px solid #ddd;">{{itemPrice}} €</td>
              <td style="padding: 12px; text-align: right; border-bottom: 1px solid #ddd;">{{itemTotal}} €</td>
            </tr>
          </tbody>
        </table>
        
        <div style="text-align: right; margin-bottom: 30px;">
          <p style="margin: 5px 0;"><strong>Sous-total HT :</strong> {{subtotal}} €</p>
          <p style="margin: 5px 0;"><strong>TVA ({{vatRate}}%) :</strong> {{vatAmount}} €</p>
          <p style="margin: 10px 0; font-size: 18px; color: #1E63FF;"><strong>Total TTC :</strong> {{total}} €</p>
        </div>
        
        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
          <p>Conditions de paiement : {{paymentTerms}}</p>
          <p>Mode de règlement : {{paymentMethod}}</p>
          <p style="margin-top: 15px; font-style: italic;">En cas de retard de paiement, seront exigibles, conformément à l'article L 441-6 du code de commerce, une indemnité calculée sur la base de trois fois le taux de l'intérêt légal en vigueur ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 euros.</p>
        </div>
      </div>
    `,
    fields: [
      { key: 'invoiceNumber', label: 'Numéro de facture', type: 'text', required: true },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'clientName', label: 'Nom du client', type: 'text', required: true },
      { key: 'clientAddress', label: 'Adresse client', type: 'text' },
      { key: 'itemDescription', label: 'Description prestation', type: 'text', required: true },
      { key: 'itemQuantity', label: 'Quantité', type: 'number', required: true },
      { key: 'itemPrice', label: 'Prix unitaire', type: 'number', required: true },
      { key: 'vatRate', label: 'Taux TVA (%)', type: 'number' },
      { key: 'paymentTerms', label: 'Conditions de paiement', type: 'text' },
      { key: 'paymentMethod', label: 'Mode de règlement', type: 'select', options: ['Virement', 'Chèque', 'Espèces', 'Carte bancaire'] }
    ]
  },
  {
    id: 'payslip',
    name: 'Fiche de paie',
    description: 'Bulletin de salaire simplifié',
    icon: '💰',
    defaultContent: `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #1E63FF; margin: 0;">BULLETIN DE PAIE</h1>
          <p style="margin: 10px 0;">Période : {{period}}</p>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-bottom: 30px; padding: 20px; background-color: #F5F8FF; border-radius: 8px;">
          <div>
            <h3 style="margin-bottom: 10px;">Employeur</h3>
            <p style="margin: 3px 0;"><strong>{{microcrecheName}}</strong></p>
            <p style="margin: 3px 0;">{{microcrecheAddress}}</p>
            <p style="margin: 3px 0;">SIRET : {{siret}}</p>
          </div>
          <div>
            <h3 style="margin-bottom: 10px;">Salarié</h3>
            <p style="margin: 3px 0;"><strong>{{employeeName}}</strong></p>
            <p style="margin: 3px 0;">Poste : {{employeePosition}}</p>
            <p style="margin: 3px 0;">N° Sécurité sociale : {{socialSecurityNumber}}</p>
          </div>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <thead>
            <tr style="background-color: #1E63FF; color: white;">
              <th style="padding: 12px; text-align: left;">Libellé</th>
              <th style="padding: 12px; text-align: center;">Base</th>
              <th style="padding: 12px; text-align: center;">Taux</th>
              <th style="padding: 12px; text-align: right;">Part salariale</th>
              <th style="padding: 12px; text-align: right;">Part patronale</th>
            </tr>
          </thead>
          <tbody>
            <tr style="background-color: #F5F8FF;">
              <td style="padding: 12px;" colspan="5"><strong>SALAIRE DE BASE</strong></td>
            </tr>
            <tr>
              <td style="padding: 12px;">Salaire de base</td>
              <td style="padding: 12px; text-align: center;">{{hoursWorked}} h</td>
              <td style="padding: 12px; text-align: center;">{{hourlyRate}} €</td>
              <td style="padding: 12px; text-align: right;">{{baseSalary}} €</td>
              <td style="padding: 12px; text-align: right;">-</td>
            </tr>
            
            <tr style="background-color: #F5F8FF;">
              <td style="padding: 12px;" colspan="5"><strong>COTISATIONS SOCIALES</strong></td>
            </tr>
            <tr>
              <td style="padding: 12px;">Sécurité sociale</td>
              <td style="padding: 12px; text-align: center;">{{baseSalary}} €</td>
              <td style="padding: 12px; text-align: center;">6.90%</td>
              <td style="padding: 12px; text-align: right;">{{socialSecurityEmployee}} €</td>
              <td style="padding: 12px; text-align: right;">{{socialSecurityEmployer}} €</td>
            </tr>
            <tr>
              <td style="padding: 12px;">Retraite complémentaire</td>
              <td style="padding: 12px; text-align: center;">{{baseSalary}} €</td>
              <td style="padding: 12px; text-align: center;">3.15%</td>
              <td style="padding: 12px; text-align: right;">{{retirementEmployee}} €</td>
              <td style="padding: 12px; text-align: right;">{{retirementEmployer}} €</td>
            </tr>
            <tr>
              <td style="padding: 12px;">Chômage</td>
              <td style="padding: 12px; text-align: center;">{{baseSalary}} €</td>
              <td style="padding: 12px; text-align: center;">2.40%</td>
              <td style="padding: 12px; text-align: right;">-</td>
              <td style="padding: 12px; text-align: right;">{{unemploymentEmployer}} €</td>
            </tr>
            
            <tr style="background-color: #F5F8FF; font-weight: bold;">
              <td style="padding: 15px;" colspan="3">TOTAL COTISATIONS</td>
              <td style="padding: 15px; text-align: right;">{{totalCotisationsEmployee}} €</td>
              <td style="padding: 15px; text-align: right;">{{totalCotisationsEmployer}} €</td>
            </tr>
          </tbody>
        </table>
        
        <div style="background-color: #1E63FF; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <p style="margin: 5px 0; font-size: 14px;">Salaire brut</p>
              <p style="margin: 5px 0; font-size: 24px; font-weight: bold;">{{grossSalary}} €</p>
            </div>
            <div style="text-align: right;">
              <p style="margin: 5px 0; font-size: 14px;">NET À PAYER</p>
              <p style="margin: 5px 0; font-size: 32px; font-weight: bold;">{{netSalary}} €</p>
            </div>
          </div>
        </div>
        
        <div style="font-size: 12px; color: #666;">
          <p><strong>Mode de paiement :</strong> {{paymentMethod}}</p>
          <p><strong>Date de paiement :</strong> {{paymentDate}}</p>
        </div>
      </div>
    `,
    fields: [
      { key: 'period', label: 'Période', type: 'text', placeholder: 'Janvier 2025', required: true },
      { key: 'employeeName', label: 'Nom du salarié', type: 'text', required: true },
      { key: 'employeePosition', label: 'Poste', type: 'text', required: true },
      { key: 'socialSecurityNumber', label: 'N° Sécurité sociale', type: 'text' },
      { key: 'hoursWorked', label: 'Heures travaillées', type: 'number', required: true },
      { key: 'hourlyRate', label: 'Taux horaire (€)', type: 'number', required: true },
      { key: 'paymentMethod', label: 'Mode de paiement', type: 'select', options: ['Virement', 'Chèque'] },
      { key: 'paymentDate', label: 'Date de paiement', type: 'date' }
    ]
  },
  {
    id: 'certificate',
    name: 'Attestation',
    description: 'Attestation ou certificat personnalisable',
    icon: '📋',
    defaultContent: `
      <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; padding: 60px 40px;">
        <div style="text-align: center; margin-bottom: 50px;">
          <img src="{{logo}}" alt="Logo" style="max-width: 120px; height: auto; margin-bottom: 20px;" />
          <h1 style="color: #1E63FF; margin: 0; font-size: 32px;">ATTESTATION</h1>
        </div>
        
        <div style="line-height: 1.8; font-size: 16px;">
          <p style="text-align: justify; margin-bottom: 30px;">
            Je soussigné(e), <strong>{{signatoryName}}</strong>, agissant en qualité de <strong>{{signatoryTitle}}</strong> 
            de la micro-crèche <strong>{{microcrecheName}}</strong>, située au <strong>{{microcrecheAddress}}</strong>,
          </p>
          
          <p style="text-align: center; font-size: 20px; margin: 40px 0; font-weight: bold; color: #1E63FF;">
            ATTESTE QUE
          </p>
          
          <p style="text-align: justify; margin-bottom: 30px;">
            {{attestationContent}}
          </p>
          
          <p style="text-align: justify; margin-bottom: 30px;">
            Cette attestation est délivrée pour servir et valoir ce que de droit.
          </p>
        </div>
        
        <div style="margin-top: 60px;">
          <p style="margin: 5px 0;">Fait à {{city}},</p>
          <p style="margin: 5px 0;">Le {{date}}</p>
        </div>
        
        <div style="margin-top: 60px; text-align: right;">
          <p style="margin: 5px 0;"><strong>{{signatoryName}}</strong></p>
          <p style="margin: 5px 0;">{{signatoryTitle}}</p>
          <div style="margin-top: 20px; border-top: 1px solid #666; width: 200px; margin-left: auto;"></div>
          <p style="margin: 10px 0; font-size: 12px; color: #666;">Signature</p>
        </div>
      </div>
    `,
    fields: [
      { key: 'signatoryName', label: 'Nom du signataire', type: 'text', required: true },
      { key: 'signatoryTitle', label: 'Fonction du signataire', type: 'text', placeholder: 'Directeur(trice)', required: true },
      { key: 'attestationContent', label: 'Contenu de l\'attestation', type: 'text', placeholder: 'Mme/M. [Nom] a bien été inscrit(e)...', required: true },
      { key: 'city', label: 'Ville', type: 'text', required: true },
      { key: 'date', label: 'Date', type: 'date', required: true }
    ]
  },
  {
    id: 'blank',
    name: 'Document vierge',
    description: 'Commencez avec un document vierge',
    icon: '📝',
    defaultContent: `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px;">
        <h1 style="color: #1E63FF;">Titre du document</h1>
        <p>Commencez à rédiger votre document ici...</p>
      </div>
    `,
    fields: []
  }
]

class DocumentsTemplateService {
  private STORAGE_KEY = 'micro_creche_documents'

  // Récupérer tous les templates disponibles
  getTemplates(): TemplateData[] {
    return documentTemplates
  }

  // Récupérer un template spécifique
  getTemplate(templateId: DocumentTemplate): TemplateData | null {
    return documentTemplates.find(t => t.id === templateId) || null
  }

  // Créer un document à partir d'un template
  createFromTemplate(
    templateId: DocumentTemplate, 
    data: {
      title: string
      microcrecheId: string
      createdBy: string
      employeeId?: string
      childId?: string
      metadata?: any
    }
  ): DocumentData {
    const template = this.getTemplate(templateId)
    if (!template) {
      throw new Error('Template non trouvé')
    }

    const doc: DocumentData = {
      id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: data.title,
      type: this.getDocumentTypeFromTemplate(templateId),
      template: templateId,
      content: template.defaultContent,
      status: 'draft',
      microcrecheId: data.microcrecheId,
      employeeId: data.employeeId,
      childId: data.childId,
      createdBy: data.createdBy,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metadata: data.metadata || {}
    }

    this.saveDocument(doc)
    return doc
  }

  // Sauvegarder un document
  saveDocument(doc: DocumentData) {
    const docs = this.getAllDocuments()
    const index = docs.findIndex(d => d.id === doc.id)
    
    if (index >= 0) {
      docs[index] = { ...doc, updatedAt: new Date().toISOString() }
    } else {
      docs.push(doc)
    }
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(docs))
  }

  // Récupérer tous les documents
  getAllDocuments(): DocumentData[] {
    const data = localStorage.getItem(this.STORAGE_KEY)
    return data ? JSON.parse(data) : []
  }

  // Récupérer un document par ID
  getDocument(id: string): DocumentData | null {
    const docs = this.getAllDocuments()
    return docs.find(d => d.id === id) || null
  }

  // Mettre à jour un document
  updateDocument(id: string, updates: Partial<DocumentData>): DocumentData {
    const doc = this.getDocument(id)
    if (!doc) {
      throw new Error('Document non trouvé')
    }

    const updated = { ...doc, ...updates, updatedAt: new Date().toISOString() }
    this.saveDocument(updated)
    return updated
  }

  // Supprimer un document
  deleteDocument(id: string): boolean {
    const docs = this.getAllDocuments()
    const filtered = docs.filter(d => d.id !== id)
    
    if (filtered.length === docs.length) {
      return false
    }
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered))
    return true
  }

  // Filtrer les documents
  filterDocuments(filters: {
    microcrecheId?: string
    type?: string
    employeeId?: string
    childId?: string
    status?: string
    search?: string
  }): DocumentData[] {
    let docs = this.getAllDocuments()

    if (filters.microcrecheId) {
      docs = docs.filter(d => d.microcrecheId === filters.microcrecheId)
    }

    if (filters.type && filters.type !== 'all') {
      docs = docs.filter(d => d.type === filters.type)
    }

    if (filters.employeeId) {
      docs = docs.filter(d => d.employeeId === filters.employeeId)
    }

    if (filters.childId) {
      docs = docs.filter(d => d.childId === filters.childId)
    }

    if (filters.status && filters.status !== 'all') {
      docs = docs.filter(d => d.status === filters.status)
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      docs = docs.filter(d => 
        d.title.toLowerCase().includes(searchLower) ||
        d.content.toLowerCase().includes(searchLower)
      )
    }

    return docs.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  }

  // Remplacer les placeholders dans le contenu
  replacePlaceholders(content: string, data: Record<string, any>): string {
    let result = content

    Object.entries(data).forEach(([key, value]) => {
      const placeholder = `{{${key}}}`
      result = result.split(placeholder).join(value?.toString() || '')
    })

    return result
  }

  private getDocumentTypeFromTemplate(template: DocumentTemplate): any {
    switch (template) {
      case 'invoice': return 'invoice'
      case 'payslip': return 'payslip'
      case 'certificate': return 'certificate'
      default: return 'other'
    }
  }
}

export const documentsTemplateService = new DocumentsTemplateService()
