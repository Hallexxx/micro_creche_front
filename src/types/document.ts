export type DocumentType = 'invoice' | 'payslip' | 'certificate' | 'contract' | 'other'

export type DocumentTemplate = 'invoice' | 'payslip' | 'certificate' | 'blank'

export type DocumentStatus = 'draft' | 'final' | 'archived'

export interface DocumentData {
  id: string
  title: string
  type: DocumentType
  template: DocumentTemplate
  content: string // HTML content
  status: DocumentStatus
  microcrecheId: string
  employeeId?: string
  childId?: string
  createdBy: string
  createdAt: string
  updatedAt: string
  metadata: {
    period?: string
    amount?: number
    recipient?: string
    [key: string]: any
  }
}

export interface TemplateData {
  id: DocumentTemplate
  name: string
  description: string
  icon: string
  defaultContent: string
  fields: TemplateField[]
}

export interface TemplateField {
  key: string
  label: string
  type: 'text' | 'number' | 'date' | 'select'
  placeholder?: string
  options?: string[]
  required?: boolean
}
