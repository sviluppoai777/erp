// Firestore Seed Data - ERP Kaizen
// Script per popolare il database con dati di esempio

const seedData = {
  // Settings del sistema
  settings: {
    id: "system",
    companyName: "Art Boundless",
    companyEmail: "info@artboundless.com",
    companyPhone: "+39 123 456 7890",
    companyAddress: {
      street: "Via Roma 123",
      city: "Milano",
      postalCode: "20100",
      country: "Italia",
      region: "Lombardia"
    },
    defaultTaxRate: 22,
    invoicePrefix: "AB",
    paymentTerms: "30 giorni",
    defaultHourlyRate: 75,
    projectStatuses: ["planning", "active", "on-hold", "completed", "cancelled"],
    taskStatuses: ["todo", "in-progress", "review", "done", "cancelled"],
    updatedAt: new Date(),
    updatedBy: "admin"
  },

  // Utenti di esempio
  users: [
    {
      id: "admin-user-id",
      email: "admin@artboundless.com",
      firstName: "Mario",
      lastName: "Rossi",
      displayName: "Mario Rossi",
      role: "admin",
      permissions: ["all"],
      department: "management",
      position: "CEO",
      hourlyRate: 100,
      createdAt: new Date(),
      lastLogin: new Date(),
      isActive: true,
      timezone: "Europe/Rome",
      language: "it",
      notifications: {
        email: true,
        push: true,
        tasks: true,
        projects: true
      }
    },
    {
      id: "manager-user-id",
      email: "manager@artboundless.com",
      firstName: "Giulia",
      lastName: "Bianchi",
      displayName: "Giulia Bianchi",
      role: "manager",
      permissions: ["clients", "projects", "tasks", "invoices"],
      department: "development",
      position: "Project Manager",
      hourlyRate: 80,
      createdAt: new Date(),
      lastLogin: new Date(),
      isActive: true,
      timezone: "Europe/Rome",
      language: "it",
      notifications: {
        email: true,
        push: true,
        tasks: true,
        projects: true
      }
    },
    {
      id: "dev-user-id",
      email: "developer@artboundless.com",
      firstName: "Luca",
      lastName: "Verdi",
      displayName: "Luca Verdi",
      role: "developer",
      permissions: ["tasks", "timeEntries"],
      department: "development",
      position: "Senior Developer",
      hourlyRate: 60,
      createdAt: new Date(),
      lastLogin: new Date(),
      isActive: true,
      timezone: "Europe/Rome",
      language: "it",
      notifications: {
        email: true,
        push: false,
        tasks: true,
        projects: false
      }
    }
  ],

  // Clienti di esempio
  clients: [
    {
      name: "TechCorp Italia",
      email: "info@techcorp.it",
      phone: "+39 02 1234 5678",
      website: "https://techcorp.it",
      company: "TechCorp Italia S.r.l.",
      vatNumber: "IT12345678901",
      fiscalCode: "TCIT12345678901",
      address: {
        street: "Via Milano 45",
        city: "Milano",
        postalCode: "20100",
        country: "Italia",
        region: "Lombardia"
      },
      sector: "technology",
      status: "active",
      priority: "high",
      assignedTo: "manager-user-id",
      source: "referral",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastContact: new Date(),
      notes: "Cliente importante per progetti web",
      documents: [],
      totalProjects: 3,
      totalRevenue: 45000,
      lastProjectDate: new Date()
    },
    {
      name: "Fashion Store",
      email: "contact@fashionstore.com",
      phone: "+39 06 9876 5432",
      website: "https://fashionstore.com",
      company: "Fashion Store S.p.A.",
      vatNumber: "IT98765432109",
      fiscalCode: "FS98765432109",
      address: {
        street: "Via Roma 100",
        city: "Roma",
        postalCode: "00100",
        country: "Italia",
        region: "Lazio"
      },
      sector: "retail",
      status: "active",
      priority: "medium",
      assignedTo: "manager-user-id",
      source: "website",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastContact: new Date(),
      notes: "E-commerce per moda",
      documents: [],
      totalProjects: 1,
      totalRevenue: 15000,
      lastProjectDate: new Date()
    },
    {
      name: "Startup Innovativa",
      email: "hello@startupinnovativa.it",
      phone: "+39 011 5555 1234",
      website: "https://startupinnovativa.it",
      company: "Startup Innovativa S.r.l.",
      vatNumber: "IT55555555555",
      fiscalCode: "ST55555555555",
      address: {
        street: "Corso Francia 200",
        city: "Torino",
        postalCode: "10100",
        country: "Italia",
        region: "Piemonte"
      },
      sector: "startup",
      status: "prospect",
      priority: "low",
      assignedTo: "dev-user-id",
      source: "social",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastContact: new Date(),
      notes: "Startup in fase di crescita",
      documents: [],
      totalProjects: 0,
      totalRevenue: 0,
      lastProjectDate: null
    }
  ],

  // Progetti di esempio
  projects: [
    {
      clientId: "techcorp-client-id", // Sarà sostituito con ID reale
      name: "Sito Web Aziendale",
      description: "Sviluppo di un sito web moderno e responsive per TechCorp Italia",
      status: "active",
      startDate: new Date("2024-01-15"),
      endDate: new Date("2024-03-15"),
      deadline: new Date("2024-03-10"),
      budget: 25000,
      spent: 15000,
      hourlyRate: 75,
      team: ["dev-user-id", "manager-user-id"],
      projectManager: "manager-user-id",
      category: "web-development",
      priority: "high",
      complexity: "medium",
      createdAt: new Date(),
      updatedAt: new Date(),
      documents: [],
      deliverables: ["Design mockup", "Frontend development", "Backend API", "Testing"],
      notes: "Progetto prioritario per il cliente",
      requirements: "Sito responsive, SEO ottimizzato, CMS integrato"
    },
    {
      clientId: "fashionstore-client-id", // Sarà sostituito con ID reale
      name: "E-commerce Platform",
      description: "Piattaforma e-commerce completa per Fashion Store",
      status: "planning",
      startDate: new Date("2024-02-01"),
      endDate: new Date("2024-05-01"),
      deadline: new Date("2024-04-30"),
      budget: 40000,
      spent: 0,
      hourlyRate: 80,
      team: ["dev-user-id"],
      projectManager: "manager-user-id",
      category: "e-commerce",
      priority: "medium",
      complexity: "complex",
      createdAt: new Date(),
      updatedAt: new Date(),
      documents: [],
      deliverables: ["UI/UX Design", "Frontend", "Backend", "Payment Integration", "Admin Panel"],
      notes: "Progetto complesso con integrazione pagamenti",
      requirements: "Integrazione Stripe, gestione inventario, analytics"
    }
  ],

  // Task di esempio
  tasks: [
    {
      projectId: "techcorp-project-id", // Sarà sostituito con ID reale
      clientId: "techcorp-client-id",
      title: "Design Homepage",
      description: "Creare il design della homepage del sito web",
      status: "done",
      priority: "high",
      complexity: "medium",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-01-20"),
      dueDate: new Date("2024-01-25"),
      completedAt: new Date("2024-01-20"),
      assignedTo: "dev-user-id",
      createdBy: "manager-user-id",
      estimatedHours: 16,
      actualHours: 14,
      dependencies: [],
      tags: ["design", "frontend"],
      category: "design",
      notes: "Design completato con successo",
      comments: []
    },
    {
      projectId: "techcorp-project-id",
      clientId: "techcorp-client-id",
      title: "Sviluppo Frontend",
      description: "Implementare il frontend della homepage",
      status: "in-progress",
      priority: "high",
      complexity: "medium",
      createdAt: new Date("2024-01-21"),
      updatedAt: new Date(),
      dueDate: new Date("2024-02-05"),
      completedAt: null,
      assignedTo: "dev-user-id",
      createdBy: "manager-user-id",
      estimatedHours: 32,
      actualHours: 8,
      dependencies: ["design-homepage-task-id"],
      tags: ["frontend", "react"],
      category: "development",
      notes: "In corso di sviluppo",
      comments: []
    },
    {
      projectId: "fashionstore-project-id",
      clientId: "fashionstore-client-id",
      title: "Analisi Requisiti",
      description: "Analizzare i requisiti per la piattaforma e-commerce",
      status: "todo",
      priority: "medium",
      complexity: "simple",
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: new Date("2024-02-10"),
      completedAt: null,
      assignedTo: "manager-user-id",
      createdBy: "manager-user-id",
      estimatedHours: 8,
      actualHours: 0,
      dependencies: [],
      tags: ["analysis", "requirements"],
      category: "planning",
      notes: "Da iniziare",
      comments: []
    }
  ],

  // Time entries di esempio
  timeEntries: [
    {
      userId: "dev-user-id",
      projectId: "techcorp-project-id",
      taskId: "design-homepage-task-id",
      clientId: "techcorp-client-id",
      date: new Date("2024-01-20"),
      startTime: new Date("2024-01-20T09:00:00"),
      endTime: new Date("2024-01-20T17:00:00"),
      duration: 8,
      description: "Completamento design homepage",
      category: "development",
      createdAt: new Date(),
      updatedAt: new Date(),
      approved: true,
      approvedBy: "manager-user-id",
      approvedAt: new Date()
    },
    {
      userId: "dev-user-id",
      projectId: "techcorp-project-id",
      taskId: "frontend-development-task-id",
      clientId: "techcorp-client-id",
      date: new Date(),
      startTime: new Date(),
      endTime: new Date(),
      duration: 4,
      description: "Sviluppo componenti React",
      category: "development",
      createdAt: new Date(),
      updatedAt: new Date(),
      approved: false,
      approvedBy: null,
      approvedAt: null
    }
  ],

  // Fatture di esempio
  invoices: [
    {
      clientId: "techcorp-client-id",
      projectId: "techcorp-project-id",
      invoiceNumber: "AB-2024-001",
      issueDate: new Date("2024-01-31"),
      dueDate: new Date("2024-02-28"),
      status: "sent",
      subtotal: 15000,
      taxRate: 22,
      taxAmount: 3300,
      total: 18300,
      items: [
        {
          description: "Sviluppo sito web - Design e Frontend",
          quantity: 1,
          unitPrice: 15000,
          total: 15000
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
      sentAt: new Date("2024-01-31"),
      paidAt: null,
      notes: "Prima fattura per progetto sito web",
      paymentTerms: "30 giorni"
    }
  ],

  // Notifiche di esempio
  notifications: [
    {
      userId: "dev-user-id",
      title: "Nuovo Task Assegnato",
      message: "Ti è stato assegnato il task 'Sviluppo Frontend'",
      type: "info",
      relatedId: "frontend-development-task-id",
      relatedType: "task",
      read: false,
      readAt: null,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 giorni
    },
    {
      userId: "manager-user-id",
      title: "Progetto Completato",
      message: "Il progetto 'Sito Web Aziendale' è stato completato",
      type: "success",
      relatedId: "techcorp-project-id",
      relatedType: "project",
      read: true,
      readAt: new Date(),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  ]
};

// Funzione per eseguire il seed del database
async function seedFirestore() {
  try {
    console.log('🌱 Inizio seed del database Firestore...');
    
    // Importa le funzioni Firestore
    const { collection, addDoc, setDoc, doc } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
    
    const db = window.firebase.db;
    
    // 1. Crea le impostazioni del sistema
    console.log('📋 Creazione impostazioni sistema...');
    await setDoc(doc(db, 'settings', 'system'), seedData.settings);
    console.log('✅ Impostazioni create');
    
    // 2. Crea gli utenti
    console.log('👥 Creazione utenti...');
    const userIds = {};
    for (const user of seedData.users) {
      const userRef = await addDoc(collection(db, 'users'), user);
      userIds[user.id] = userRef.id;
      console.log(`✅ Utente creato: ${user.displayName}`);
    }
    
    // 3. Crea i clienti
    console.log('🏢 Creazione clienti...');
    const clientIds = {};
    for (const client of seedData.clients) {
      const clientRef = await addDoc(collection(db, 'clients'), client);
      clientIds[client.name.toLowerCase().replace(/\s+/g, '')] = clientRef.id;
      console.log(`✅ Cliente creato: ${client.name}`);
    }
    
    // 4. Crea i progetti
    console.log('📁 Creazione progetti...');
    const projectIds = {};
    for (const project of seedData.projects) {
      // Sostituisci i riferimenti ai clienti
      const clientKey = project.clientId.replace('-client-id', '').replace('techcorp', 'techcorp').replace('fashionstore', 'fashionstore');
      const actualClientId = clientIds[clientKey];
      
      const projectData = {
        ...project,
        clientId: actualClientId
      };
      
      const projectRef = await addDoc(collection(db, 'projects'), projectData);
      projectIds[project.clientId] = projectRef.id;
      console.log(`✅ Progetto creato: ${project.name}`);
    }
    
    // 5. Crea i task
    console.log('📝 Creazione task...');
    const taskIds = {};
    for (const task of seedData.tasks) {
      const projectKey = task.projectId.replace('-project-id', '').replace('techcorp', 'techcorp').replace('fashionstore', 'fashionstore');
      const actualProjectId = projectIds[task.projectId];
      const actualClientId = clientIds[task.clientId.replace('-client-id', '').replace('techcorp', 'techcorp').replace('fashionstore', 'fashionstore')];
      
      const taskData = {
        ...task,
        projectId: actualProjectId,
        clientId: actualClientId
      };
      
      const taskRef = await addDoc(collection(db, 'tasks'), taskData);
      taskIds[task.title.toLowerCase().replace(/\s+/g, '-')] = taskRef.id;
      console.log(`✅ Task creato: ${task.title}`);
    }
    
    // 6. Crea le time entries
    console.log('⏰ Creazione time entries...');
    for (const entry of seedData.timeEntries) {
      const actualProjectId = projectIds[entry.projectId];
      const actualClientId = clientIds[entry.clientId.replace('-client-id', '').replace('techcorp', 'techcorp').replace('fashionstore', 'fashionstore')];
      
      const entryData = {
        ...entry,
        projectId: actualProjectId,
        clientId: actualClientId
      };
      
      await addDoc(collection(db, 'timeEntries'), entryData);
      console.log(`✅ Time entry creato per ${entry.description}`);
    }
    
    // 7. Crea le fatture
    console.log('💰 Creazione fatture...');
    for (const invoice of seedData.invoices) {
      const actualClientId = clientIds[invoice.clientId.replace('-client-id', '').replace('techcorp', 'techcorp').replace('fashionstore', 'fashionstore')];
      const actualProjectId = projectIds[invoice.projectId];
      
      const invoiceData = {
        ...invoice,
        clientId: actualClientId,
        projectId: actualProjectId
      };
      
      await addDoc(collection(db, 'invoices'), invoiceData);
      console.log(`✅ Fattura creata: ${invoice.invoiceNumber}`);
    }
    
    // 8. Crea le notifiche
    console.log('🔔 Creazione notifiche...');
    for (const notification of seedData.notifications) {
      await addDoc(collection(db, 'notifications'), notification);
      console.log(`✅ Notifica creata: ${notification.title}`);
    }
    
    console.log('🎉 Seed del database completato con successo!');
    console.log('📊 Riepilogo:');
    console.log(`   - ${seedData.users.length} utenti`);
    console.log(`   - ${seedData.clients.length} clienti`);
    console.log(`   - ${seedData.projects.length} progetti`);
    console.log(`   - ${seedData.tasks.length} task`);
    console.log(`   - ${seedData.timeEntries.length} time entries`);
    console.log(`   - ${seedData.invoices.length} fatture`);
    console.log(`   - ${seedData.notifications.length} notifiche`);
    
    return { success: true, message: 'Database popolato con successo!' };
    
  } catch (error) {
    console.error('❌ Errore durante il seed:', error);
    return { success: false, error: error.message };
  }
}

// Esporta per uso globale
window.seedFirestore = seedFirestore;
window.seedData = seedData;
