/* ============================================
   ERP KAIZEN - CLIENTS DATA
   Mock data per clienti
   ============================================ */

const clientsData = [
    {
        id: 1,
        name: 'ABC Fashion',
        legalName: 'ABC Fashion S.r.l.',
        logo: null,
        sector: 'E-commerce / Moda',
        status: 'active',
        contact: {
            name: 'Marco Bini',
            role: 'CEO',
            email: 'marco@abcfashion.it',
            phone: '+39 333 1234567',
            linkedin: 'https://linkedin.com/in/marcobini'
        },
        address: {
            street: 'Via Roma 123',
            city: 'Milano',
            zip: '20100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 3,
            projectsActive: 2,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 78000,
            invoiced: 65000,
            avgMargin: 42,
            satisfaction: 4.8
        },
        projects: [1, 2, 5],
        since: '2024-01-15',
        notes: 'Cliente strategico per settore moda',
        tags: ['VIP', 'E-commerce', 'Recurring'],
        isFavorite: true
    },
    {
        id: 2,
        name: 'FitCorp Inc',
        legalName: 'FitCorp International Ltd',
        logo: null,
        sector: 'Fitness / Health Tech',
        status: 'active',
        contact: {
            name: 'Sara Neri',
            role: 'CTO',
            email: 'sara@fitcorp.com',
            phone: '+39 345 9876543',
            linkedin: null
        },
        address: {
            street: 'Corso Venezia 45',
            city: 'Roma',
            zip: '00100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 2,
            projectsActive: 1,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 54000,
            invoiced: 48000,
            avgMargin: 38,
            satisfaction: 4.5
        },
        projects: [2, 3],
        since: '2024-02-20',
        tags: ['Mobile', 'Health'],
        isFavorite: false
    },
    {
        id: 3,
        name: 'StartupX',
        legalName: 'StartupX S.r.l.',
        logo: null,
        sector: 'Tech / Software',
        status: 'active',
        contact: {
            name: 'Luca Rossi',
            role: 'Founder',
            email: 'luca@startupx.io',
            phone: '+39 320 5551234',
            linkedin: null
        },
        address: {
            street: 'Via Veneto 88',
            city: 'Torino',
            zip: '10100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 1,
            projectsActive: 1,
            projectsCompleted: 0,
            projectsPaused: 0,
            totalValue: 12000,
            invoiced: 4000,
            avgMargin: 35,
            satisfaction: 4.2
        },
        projects: [3],
        since: '2024-09-10',
        tags: ['Startup', 'New'],
        isFavorite: false
    },
    {
        id: 4,
        name: 'TechCorp International',
        legalName: 'TechCorp International S.p.A.',
        logo: null,
        sector: 'Tech / Enterprise',
        status: 'active',
        contact: {
            name: 'Anna Verdi',
            role: 'Head of Digital',
            email: 'anna.verdi@techcorp.com',
            phone: '+39 02 5551111',
            linkedin: null
        },
        address: {
            street: 'Piazza Duomo 1',
            city: 'Milano',
            zip: '20121',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 4,
            projectsActive: 2,
            projectsCompleted: 1,
            projectsPaused: 1,
            totalValue: 125000,
            invoiced: 95000,
            avgMargin: 45,
            satisfaction: 4.9
        },
        projects: [4, 6, 7, 8],
        since: '2023-11-05',
        tags: ['Enterprise', 'VIP', 'Long-term'],
        isFavorite: true
    },
    {
        id: 5,
        name: 'GreenFood Co',
        legalName: 'GreenFood Company Ltd',
        logo: null,
        sector: 'Food & Beverage',
        status: 'active',
        contact: {
            name: 'Paolo Gialli',
            role: 'Marketing Director',
            email: 'paolo@greenfood.it',
            phone: '+39 333 7778888',
            linkedin: null
        },
        address: {
            street: 'Via Garibaldi 56',
            city: 'Bologna',
            zip: '40100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 2,
            projectsActive: 1,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 32000,
            invoiced: 28000,
            avgMargin: 40,
            satisfaction: 4.6
        },
        projects: [9, 10],
        since: '2024-03-12',
        tags: ['Food', 'Sustainable'],
        isFavorite: false
    },
    {
        id: 6,
        name: 'DesignStudio Pro',
        legalName: 'DesignStudio Professional S.r.l.',
        logo: null,
        sector: 'Design / Creative',
        status: 'active',
        contact: {
            name: 'Giulia Blu',
            role: 'Creative Director',
            email: 'giulia@designstudio.it',
            phone: '+39 340 1112233',
            linkedin: null
        },
        address: {
            street: 'Via Dante 22',
            city: 'Firenze',
            zip: '50100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 3,
            projectsActive: 2,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 45000,
            invoiced: 35000,
            avgMargin: 48,
            satisfaction: 4.7
        },
        projects: [6, 11, 12],
        since: '2024-01-20',
        tags: ['Design', 'Creative'],
        isFavorite: true
    },
    {
        id: 7,
        name: 'MediaGroup Inc',
        legalName: 'MediaGroup International Inc',
        logo: null,
        sector: 'Media / Publishing',
        status: 'active',
        contact: {
            name: 'Roberto Grigi',
            role: 'CEO',
            email: 'roberto@mediagroup.com',
            phone: '+39 06 5554444',
            linkedin: null
        },
        address: {
            street: 'Via del Corso 200',
            city: 'Roma',
            zip: '00186',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 5,
            projectsActive: 3,
            projectsCompleted: 2,
            projectsPaused: 0,
            totalValue: 98000,
            invoiced: 72000,
            avgMargin: 43,
            satisfaction: 4.4
        },
        projects: [13, 14, 15, 16, 17],
        since: '2023-08-15',
        tags: ['Media', 'Publishing', 'Long-term'],
        isFavorite: false
    },
    {
        id: 8,
        name: 'EduTech Solutions',
        legalName: 'EduTech Solutions S.r.l.',
        logo: null,
        sector: 'Education / E-learning',
        status: 'active',
        contact: {
            name: 'Francesca Rosa',
            role: 'Product Manager',
            email: 'francesca@edutech.it',
            phone: '+39 348 2223344',
            linkedin: null
        },
        address: {
            street: 'Viale Europa 78',
            city: 'Padova',
            zip: '35100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 2,
            projectsActive: 1,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 38000,
            invoiced: 32000,
            avgMargin: 41,
            satisfaction: 4.8
        },
        projects: [18, 19],
        since: '2024-04-05',
        tags: ['Education', 'E-learning'],
        isFavorite: false
    },
    {
        id: 9,
        name: 'Luxury Hotels Group',
        legalName: 'Luxury Hotels Group S.p.A.',
        logo: null,
        sector: 'Hospitality / Tourism',
        status: 'active',
        contact: {
            name: 'Alessandro Bianchi',
            role: 'Digital Manager',
            email: 'alessandro@luxuryhotels.it',
            phone: '+39 041 7778899',
            linkedin: null
        },
        address: {
            street: 'Canal Grande 100',
            city: 'Venezia',
            zip: '30100',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 3,
            projectsActive: 2,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 67000,
            invoiced: 54000,
            avgMargin: 39,
            satisfaction: 4.9
        },
        projects: [20, 21, 22],
        since: '2024-02-28',
        tags: ['Luxury', 'Tourism', 'VIP'],
        isFavorite: true
    },
    {
        id: 10,
        name: 'AutoParts Direct',
        legalName: 'AutoParts Direct S.r.l.',
        logo: null,
        sector: 'Automotive / E-commerce',
        status: 'active',
        contact: {
            name: 'Davide Marroni',
            role: 'Operations Manager',
            email: 'davide@autoparts.it',
            phone: '+39 011 3334455',
            linkedin: null
        },
        address: {
            street: 'Corso Francia 250',
            city: 'Torino',
            zip: '10145',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 1,
            projectsActive: 1,
            projectsCompleted: 0,
            projectsPaused: 0,
            totalValue: 28000,
            invoiced: 12000,
            avgMargin: 36,
            satisfaction: 4.3
        },
        projects: [23],
        since: '2024-07-15',
        tags: ['Automotive', 'E-commerce'],
        isFavorite: false
    },
    {
        id: 11,
        name: 'RetailChain SpA',
        legalName: 'RetailChain Italia S.p.A.',
        logo: null,
        sector: 'Retail / GDO',
        status: 'archived',
        contact: {
            name: 'Simone Verdi',
            role: 'IT Director',
            email: 'simone@retailchain.it',
            phone: '+39 02 1234567',
            linkedin: null
        },
        address: {
            street: 'Via Montenapoleone 8',
            city: 'Milano',
            zip: '20121',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 2,
            projectsActive: 0,
            projectsCompleted: 2,
            projectsPaused: 0,
            totalValue: 55000,
            invoiced: 55000,
            avgMargin: 37,
            satisfaction: 4.1
        },
        projects: [24, 25],
        since: '2023-05-10',
        tags: ['Retail', 'Archived'],
        isFavorite: false
    },
    {
        id: 12,
        name: 'FinTech Innovations',
        legalName: 'FinTech Innovations Ltd',
        logo: null,
        sector: 'Finance / FinTech',
        status: 'archived',
        contact: {
            name: 'Elena Neri',
            role: 'COO',
            email: 'elena@fintech.com',
            phone: '+39 06 9998877',
            linkedin: null
        },
        address: {
            street: 'Via Nazionale 100',
            city: 'Roma',
            zip: '00184',
            country: 'Italia'
        },
        stats: {
            projectsTotal: 1,
            projectsActive: 0,
            projectsCompleted: 1,
            projectsPaused: 0,
            totalValue: 42000,
            invoiced: 42000,
            avgMargin: 44,
            satisfaction: 4.6
        },
        projects: [26],
        since: '2023-09-01',
        tags: ['FinTech', 'Archived'],
        isFavorite: false
    }
];

// Helper function to get client by ID
function getClientById(id) {
    return clientsData.find(client => client.id === id);
}

// Helper function to get clients by status
function getClientsByStatus(status) {
    if (status === 'all') return clientsData;
    return clientsData.filter(client => client.status === status);
}

// Helper function to get client initials
function getClientInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
}

// Helper function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('it-IT', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Helper function to get random gradient
function getClientGradient(id) {
    const gradients = [
        'linear-gradient(135deg, var(--primary-500), var(--info-500))',
        'linear-gradient(135deg, var(--success-500), var(--success-600))',
        'linear-gradient(135deg, var(--warning-500), var(--warning-600))',
        'linear-gradient(135deg, var(--info-500), var(--info-600))',
        'linear-gradient(135deg, var(--danger-500), var(--danger-600))',
        'linear-gradient(135deg, var(--purple-500), var(--pink-500))'
    ];
    return gradients[id % gradients.length];
}


