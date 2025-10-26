import { Timestamp } from 'firebase/firestore'

// Base types
export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
}

export interface Comment {
  id: string
  userId: string
  content: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

// User types
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  displayName: string
  avatar?: string
  role: 'admin' | 'manager' | 'developer' | 'designer'
  permissions: string[]
  department: string
  position: string
  hourlyRate: number
  skills: string[]
  isActive: boolean
  createdAt: Timestamp
  lastLogin: Timestamp
  preferences: {
    timezone: string
    language: string
    theme: 'light' | 'dark'
    notifications: NotificationSettings
  }
}

// Contact Person
export interface ContactPerson {
  nome: string
  ruolo: string
  email: string
  telefono?: string
  cellulare?: string
  isPrimary: boolean
}

// Client Stats (denormalized for performance)
export interface ClientStats {
  progettiTotali: number
  progettiAttivi: number
  progettiCompletati: number
  progettiInPausa: number
  valoreTotale: number
  fatturatoTotale: number
  percentualeFatturato: number
  margineMedio: number
  fattureTotali: number
  fattureScadute: number
  comunicazioniTotali: number
  filesTotali: number
}

// Client types
export interface Client {
  id: string
  
  // Informazioni base
  ragioneSociale: string
  nomeCommerciale?: string
  partitaIva: string
  codiceFiscale?: string
  
  // Campi legacy (manteniamo per compatibilità)
  name: string
  email: string
  phone: string
  website?: string
  company: string
  vatNumber?: string
  fiscalCode?: string
  
  // Categorizzazione
  settore: string
  industria?: string
  tags: string[]
  sector: string // Legacy
  
  // Contatto principale
  contattoPrincipale: ContactPerson
  contattiSecondari?: ContactPerson[]
  
  // Indirizzo
  indirizzo: Address
  address: Address // Legacy
  
  // Info commerciali
  clienteDal: Timestamp
  clienteId: string
  stato: 'attivo' | 'inattivo' | 'prospetto' | 'perso'
  status: 'active' | 'inactive' | 'prospect' | 'archived' // Legacy
  priority: 'low' | 'medium' | 'high'
  assignedTo: string // User ID
  source: string
  
  // Rating e soddisfazione
  soddisfazione: number // 1-5
  ultimaValutazione?: Timestamp
  
  // Statistiche aggregate
  stats: ClientStats
  
  // Legacy fields
  notes?: string
  documents: string[] // URLs
  totalProjects: number
  totalRevenue: number
  lastProjectDate?: Timestamp
  
  // Metadata
  avatar?: string
  colore?: string
  isActive: boolean
  createdAt: Timestamp
  updatedAt: Timestamp
  createdBy: string
  lastModifiedBy: string
}

// Project types
export interface Project {
  id: string
  clientId: string
  name: string
  description: string
  status: 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled'
  startDate?: Timestamp
  endDate?: Timestamp
  deadline?: Timestamp
  budget: number
  spent: number
  hourlyRate: number
  team: string[] // User IDs
  projectManager: string // User ID
  category: string
  priority: 'low' | 'medium' | 'high'
  complexity: 'simple' | 'medium' | 'complex'
  documents: string[]
  deliverables: string[]
  notes?: string
  requirements?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Task types
export interface Task {
  id: string
  projectId: string
  clientId: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'review' | 'done' | 'cancelled'
  priority: 'low' | 'medium' | 'high'
  complexity: 'simple' | 'medium' | 'complex'
  assignedTo: string // User ID
  createdBy: string // User ID
  estimatedHours: number
  actualHours: number
  dueDate?: Timestamp
  completedAt?: Timestamp
  dependencies: string[] // Task IDs
  tags: string[]
  category: string
  comments: Comment[]
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Time Entry types
export interface TimeEntry {
  id: string
  userId: string
  projectId: string
  taskId?: string
  clientId: string
  date: Timestamp
  startTime: Timestamp
  endTime: Timestamp
  duration: number // hours
  description: string
  category: string
  approved: boolean
  approvedBy?: string
  approvedAt?: Timestamp
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Invoice types
export interface Invoice {
  id: string
  clientId: string
  projectId?: string
  invoiceNumber: string
  issueDate: Timestamp
  dueDate: Timestamp
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  subtotal: number
  taxRate: number
  taxAmount: number
  total: number
  items: InvoiceItem[]
  notes?: string
  paymentTerms: string
  sentAt?: Timestamp
  paidAt?: Timestamp
  createdAt: Timestamp
  updatedAt: Timestamp
}

// Notification types
export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'warning' | 'error' | 'success'
  relatedId?: string
  relatedType?: string
  read: boolean
  readAt?: Timestamp
  createdAt: Timestamp
  expiresAt?: Timestamp
}

// Communication types
export interface Communication {
  id: string
  clientId: string
  projectId?: string
  tipo: 'email' | 'call' | 'meeting' | 'nota' | 'whatsapp'
  oggetto: string
  descrizione?: string
  partecipanti: {
    userId: string
    nome: string
    ruolo: 'mittente' | 'destinatario' | 'partecipante'
  }[]
  durata?: number // minuti (per call/meeting)
  data: Timestamp
  createdAt: Timestamp
  createdBy: string
  allegati?: {
    nome: string
    url: string
    tipo: string
  }[]
}

// File types
export interface ClientFile {
  id: string
  clientId: string
  projectId?: string
  nome: string
  tipo: string // MIME type
  dimensione: number // bytes
  categoria: 'contratto' | 'fattura' | 'proposta' | 'documento' | 'immagine' | 'altro'
  storagePath: string
  downloadUrl: string
  uploadedAt: Timestamp
  uploadedBy: string
  tags: string[]
  note?: string
}

// Settings types
export interface Settings {
  id: 'system'
  companyName: string
  companyEmail: string
  companyPhone: string
  companyAddress: Address
  defaultTaxRate: number
  invoicePrefix: string
  paymentTerms: string
  defaultHourlyRate: number
  projectStatuses: string[]
  taskStatuses: string[]
  updatedAt: Timestamp
  updatedBy: string
}

// Form types
export interface CreateClientForm {
  name: string
  email: string
  phone: string
  website?: string
  company: string
  vatNumber?: string
  fiscalCode?: string
  address: Address
  sector: string
  priority: 'low' | 'medium' | 'high'
  assignedTo: string
  source: string
  notes?: string
}

export interface CreateProjectForm {
  clientId: string
  name: string
  description: string
  startDate?: string
  endDate?: string
  deadline?: string
  budget: number
  hourlyRate: number
  team: string[]
  projectManager: string
  category: string
  priority: 'low' | 'medium' | 'high'
  complexity: 'simple' | 'medium' | 'complex'
  requirements?: string
}

export interface CreateTaskForm {
  projectId: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  complexity: 'simple' | 'medium' | 'complex'
  assignedTo: string
  estimatedHours: number
  dueDate?: string
  tags: string[]
  category: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasNext: boolean
  hasPrev: boolean
}

// Filter types
export interface ClientFilters {
  status?: string
  priority?: string
  assignedTo?: string
  sector?: string
  search?: string
}

export interface ProjectFilters {
  status?: string
  priority?: string
  clientId?: string
  projectManager?: string
  category?: string
  search?: string
}

export interface TaskFilters {
  status?: string
  priority?: string
  projectId?: string
  assignedTo?: string
  category?: string
  search?: string
}
