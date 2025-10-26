# Firestore Database Structure - ERP Kaizen

## 📊 Struttura Collezioni

### 1. **clients** (Clienti)
```javascript
{
  // Identificatori
  id: "auto-generated",
  
  // Informazioni base
  name: "string",           // Nome cliente
  email: "string",          // Email principale
  phone: "string",          // Telefono principale
  website: "string",        // Sito web
  
  // Dettagli aziendali
  company: "string",       // Nome azienda
  vatNumber: "string",     // Partita IVA
  fiscalCode: "string",     // Codice fiscale
  
  // Indirizzo
  address: {
    street: "string",
    city: "string",
    postalCode: "string",
    country: "string",
    region: "string"
  },
  
  // Categorizzazione
  sector: "string",         // Settore (tech, finance, healthcare, etc.)
  status: "string",         // active, inactive, prospect, archived
  priority: "string",       // high, medium, low
  
  // Relazioni
  assignedTo: "string",     // User ID del responsabile
  source: "string",         // Come ci ha contattato
  
  // Metadati
  createdAt: "timestamp",
  updatedAt: "timestamp",
  lastContact: "timestamp",
  
  // Note e documenti
  notes: "string",
  documents: ["string"],    // Array di URL documenti
  
  // Statistiche
  totalProjects: "number",
  totalRevenue: "number",
  lastProjectDate: "timestamp"
}
```

### 2. **projects** (Progetti)
```javascript
{
  // Identificatori
  id: "auto-generated",
  clientId: "string",       // Riferimento al cliente
  
  // Informazioni base
  name: "string",           // Nome progetto
  description: "string",    // Descrizione dettagliata
  status: "string",         // planning, active, on-hold, completed, cancelled
  
  // Date importanti
  startDate: "timestamp",
  endDate: "timestamp",
  deadline: "timestamp",
  
  // Budget e costi
  budget: "number",         // Budget totale
  spent: "number",          // Speso finora
  hourlyRate: "number",     // Tariffa oraria
  
  // Team
  team: ["string"],         // Array di User ID
  projectManager: "string", // User ID del PM
  
  // Categorizzazione
  category: "string",       // web-dev, mobile, consulting, etc.
  priority: "string",       // high, medium, low
  complexity: "string",     // simple, medium, complex
  
  // Metadati
  createdAt: "timestamp",
  updatedAt: "timestamp",
  
  // Documenti e file
  documents: ["string"],    // Array di URL documenti
  deliverables: ["string"], // Array di deliverable
  
  // Note
  notes: "string",
  requirements: "string"
}
```

### 3. **tasks** (Task/Attività)
```javascript
{
  // Identificatori
  id: "auto-generated",
  projectId: "string",      // Riferimento al progetto
  clientId: "string",       // Riferimento al cliente
  
  // Informazioni base
  title: "string",          // Titolo task
  description: "string",     // Descrizione dettagliata
  status: "string",         // todo, in-progress, review, done, cancelled
  
  // Priorità e complessità
  priority: "string",       // high, medium, low
  complexity: "string",     // simple, medium, complex
  
  // Date
  createdAt: "timestamp",
  updatedAt: "timestamp",
  dueDate: "timestamp",
  completedAt: "timestamp",
  
  // Assegnazione
  assignedTo: "string",     // User ID
  createdBy: "string",      // User ID
  
  // Tempo
  estimatedHours: "number", // Ore stimate
  actualHours: "number",    // Ore effettive
  
  // Dipendenze
  dependencies: ["string"], // Array di Task ID
  
  // Tags e categorizzazione
  tags: ["string"],         // Array di tag
  category: "string",       // development, design, testing, etc.
  
  // Note e commenti
  notes: "string",
  comments: [{
    id: "string",
    userId: "string",
    text: "string",
    createdAt: "timestamp"
  }]
}
```

### 4. **users** (Utenti del sistema)
```javascript
{
  // Identificatori
  id: "string",             // Firebase Auth UID
  email: "string",           // Email
  
  // Informazioni personali
  firstName: "string",
  lastName: "string",
  displayName: "string",
  avatar: "string",          // URL avatar
  
  // Ruolo e permessi
  role: "string",           // admin, manager, developer, designer
  permissions: ["string"],   // Array di permessi specifici
  
  // Informazioni lavorative
  department: "string",      // development, design, marketing, etc.
  position: "string",        // Senior Developer, Designer, etc.
  hourlyRate: "number",     // Tariffa oraria
  
  // Date
  createdAt: "timestamp",
  lastLogin: "timestamp",
  isActive: "boolean",
  
  // Preferenze
  timezone: "string",
  language: "string",
  notifications: {
    email: "boolean",
    push: "boolean",
    tasks: "boolean",
    projects: "boolean"
  }
}
```

### 5. **invoices** (Fatture)
```javascript
{
  // Identificatori
  id: "auto-generated",
  clientId: "string",       // Riferimento al cliente
  projectId: "string",      // Riferimento al progetto (opzionale)
  
  // Informazioni fattura
  invoiceNumber: "string",  // Numero fattura
  issueDate: "timestamp",
  dueDate: "timestamp",
  status: "string",         // draft, sent, paid, overdue, cancelled
  
  // Importi
  subtotal: "number",       // Totale senza IVA
  taxRate: "number",        // Percentuale IVA
  taxAmount: "number",      // Importo IVA
  total: "number",          // Totale finale
  
  // Voci fattura
  items: [{
    description: "string",
    quantity: "number",
    unitPrice: "number",
    total: "number"
  }],
  
  // Metadati
  createdAt: "timestamp",
  updatedAt: "timestamp",
  sentAt: "timestamp",
  paidAt: "timestamp",
  
  // Note
  notes: "string",
  paymentTerms: "string"
}
```

### 6. **timeEntries** (Registrazione ore)
```javascript
{
  // Identificatori
  id: "auto-generated",
  userId: "string",         // Chi ha lavorato
  projectId: "string",      // Su quale progetto
  taskId: "string",         // Su quale task (opzionale)
  clientId: "string",       // Per quale cliente
  
  // Informazioni tempo
  date: "timestamp",        // Data del lavoro
  startTime: "timestamp",   // Ora inizio
  endTime: "timestamp",     // Ora fine
  duration: "number",       // Durata in ore
  
  // Descrizione lavoro
  description: "string",     // Cosa è stato fatto
  category: "string",       // development, meeting, research, etc.
  
  // Metadati
  createdAt: "timestamp",
  updatedAt: "timestamp",
  
  // Approvazione
  approved: "boolean",
  approvedBy: "string",    // User ID
  approvedAt: "timestamp"
}
```

### 7. **notifications** (Notifiche)
```javascript
{
  // Identificatori
  id: "auto-generated",
  userId: "string",         // Destinatario
  
  // Contenuto
  title: "string",
  message: "string",
  type: "string",           // info, warning, error, success
  
  // Riferimenti
  relatedId: "string",      // ID di progetto, task, etc.
  relatedType: "string",    // project, task, invoice, etc.
  
  // Stato
  read: "boolean",
  readAt: "timestamp",
  
  // Metadati
  createdAt: "timestamp",
  expiresAt: "timestamp"    // Quando scade la notifica
}
```

### 8. **settings** (Impostazioni sistema)
```javascript
{
  // Identificatori
  id: "system",             // Sempre "system"
  
  // Configurazione generale
  companyName: "string",
  companyEmail: "string",
  companyPhone: "string",
  companyAddress: "object",
  
  // Configurazione fatturazione
  defaultTaxRate: "number",
  invoicePrefix: "string",
  paymentTerms: "string",
  
  // Configurazione progetti
  defaultHourlyRate: "number",
  projectStatuses: ["string"],
  taskStatuses: ["string"],
  
  // Metadati
  updatedAt: "timestamp",
  updatedBy: "string"       // User ID
}
```

## 🔗 Relazioni tra Collezioni

```
clients (1) ──→ (N) projects
projects (1) ──→ (N) tasks
projects (1) ──→ (N) invoices
projects (1) ──→ (N) timeEntries
users (1) ──→ (N) projects (assignedTo)
users (1) ──→ (N) tasks (assignedTo)
users (1) ──→ (N) timeEntries
users (1) ──→ (N) notifications
```

## 📈 Indici Consigliati

### Indici Composti per Query Frequenti:

1. **clients**: `[status, createdAt]`, `[sector, status]`, `[assignedTo, status]`
2. **projects**: `[clientId, status]`, `[status, deadline]`, `[assignedTo, status]`
3. **tasks**: `[projectId, status]`, `[assignedTo, status]`, `[status, dueDate]`
4. **timeEntries**: `[userId, date]`, `[projectId, date]`, `[date, approved]`
5. **invoices**: `[clientId, status]`, `[status, dueDate]`
6. **notifications**: `[userId, read]`, `[userId, createdAt]`

## 🔒 Regole di Sicurezza

### Regole Base:
- Solo utenti autenticati possono leggere/scrivere
- Gli utenti possono modificare solo i propri dati
- Gli admin possono modificare tutto
- I manager possono vedere i progetti del loro team

### Regole Specifiche per Collezione:
- **clients**: Lettura per tutti, scrittura per manager+
- **projects**: Lettura per team members, scrittura per manager+
- **tasks**: Lettura per team members, scrittura per assigned user e manager+
- **timeEntries**: Lettura/scrittura solo per owner e manager+
- **invoices**: Solo admin e manager
- **users**: Lettura per tutti, scrittura solo per admin
- **notifications**: Solo per owner
- **settings**: Solo admin
