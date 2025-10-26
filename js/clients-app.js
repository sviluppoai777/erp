/* ============================================
   ERP KAIZEN - CLIENTS APP
   Client list logic and interactions with REAL CRUD operations
   ============================================ */

let currentView = 'grid';
let currentStatus = 'active';
let currentSearch = '';
let currentSector = '';
let currentSort = 'name';
let editingClientId = null;

// DOM Elements - Will be initialized on DOMContentLoaded
let clientsContainer;
let searchInput;
let filterSector;
let filterSort;
let viewToggles;
let statusTabs;
let newClientBtn;
let newClientModal;
let newClientOverlay;
let cancelNewClient;
let newClientForm;

// Load clients from localStorage or use default data
function loadClients() {
    const stored = localStorage.getItem('erpKaizenClients');
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            // Replace clientsData with stored data
            clientsData.length = 0;
            clientsData.push(...parsed);
            console.log('✅ Loaded', parsed.length, 'clients from localStorage');
        } catch (e) {
            console.error('Error loading clients:', e);
            // If error, use default data and save it
            saveClients();
        }
    } else {
        // First time: save default data to localStorage
        console.log('📦 First load: saving', clientsData.length, 'default clients to localStorage');
        saveClients();
    }
}

// Save clients to localStorage
function saveClients() {
    try {
        localStorage.setItem('erpKaizenClients', JSON.stringify(clientsData));
    } catch (e) {
        console.error('Error saving clients:', e);
        showToast('Errore nel salvataggio dei dati', 'danger');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initialize DOM Elements
    clientsContainer = document.getElementById('clientsContainer');
    searchInput = document.getElementById('searchClients');
    filterSector = document.getElementById('filterSector');
    filterSort = document.getElementById('filterSort');
    viewToggles = document.querySelectorAll('.view-toggle__btn');
    statusTabs = document.querySelectorAll('.clients-tab');
    newClientBtn = document.getElementById('newClientBtn');
    newClientModal = document.getElementById('newClientModal');
    newClientOverlay = document.getElementById('newClientOverlay');
    cancelNewClient = document.getElementById('cancelNewClient');
    newClientForm = document.getElementById('newClientForm');
    
    // Load clients from storage
    loadClients();
    
    // Check URL params
    const urlParams = new URLSearchParams(window.location.search);
    const statusParam = urlParams.get('status');
    if (statusParam) {
        currentStatus = statusParam;
        updateActiveTab();
    }
    
    // Check if we need to open edit modal
    const editParam = urlParams.get('edit');
    if (editParam) {
        const editId = parseInt(editParam);
        setTimeout(() => {
            editClient(editId);
        }, 300);
    }

    // Load saved view preference
    const savedView = localStorage.getItem('clientsView');
    if (savedView) {
        currentView = savedView;
        updateViewToggle();
    }

    console.log('🚀 About to call renderClients()...');
    console.log('📊 clientsData available:', clientsData ? clientsData.length : 'UNDEFINED');
    console.log('📊 clientsContainer:', clientsContainer ? 'FOUND' : 'NOT FOUND');
    
    renderClients();
    setupEventListeners();
    updatePageTitle();
    
    console.log('👤 Clients page loaded - Ready for use!');
    console.log('📊 Total clients:', clientsData.length);
    console.log('📊 Active clients:', clientsData.filter(c => c.status === 'active').length);
    console.log('📊 Archived clients:', clientsData.filter(c => c.status === 'archived').length);
    
    console.log('');
    console.log('🔍 POST-RENDER CHECK:');
    console.log('   Container children:', clientsContainer.children.length);
    console.log('   Container innerHTML length:', clientsContainer.innerHTML.length);
});

// Setup Event Listeners
function setupEventListeners() {
    // Search
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            renderClients();
        });
    }

    // Filters
    if (filterSector) {
        filterSector.addEventListener('change', (e) => {
            currentSector = e.target.value;
            renderClients();
        });
    }

    if (filterSort) {
        filterSort.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderClients();
        });
    }

    // View Toggle
    viewToggles.forEach(btn => {
        btn.addEventListener('click', () => {
            currentView = btn.dataset.view;
            localStorage.setItem('clientsView', currentView);
            updateViewToggle();
            renderClients();
        });
    });

    // Status Tabs
    statusTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentStatus = tab.dataset.status;
            updateActiveTab();
            renderClients();
            
            // Update URL
            const url = new URL(window.location);
            if (currentStatus === 'active') {
                url.searchParams.delete('status');
            } else {
                url.searchParams.set('status', currentStatus);
            }
            window.history.pushState({}, '', url);
        });
    });

    // New Client Modal
    if (newClientBtn) {
        newClientBtn.addEventListener('click', () => {
            console.log('🆕 Opening new client modal...');
            editingClientId = null; // Reset editing mode
            newClientForm.reset();
            
            // Reset modal title and button
            const modalTitle = newClientModal.querySelector('h2');
            if (modalTitle) modalTitle.textContent = '👤 Nuovo Cliente';
            const submitBtn = newClientForm.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.textContent = 'Crea Cliente';
            
            newClientModal.classList.add('is-active');
            console.log('✅ Modal opened, class added:', newClientModal.classList.contains('is-active'));
        });
        console.log('✅ Event listener added to newClientBtn');
    } else {
        console.error('❌ newClientBtn not found!');
    }

    if (newClientOverlay) {
        newClientOverlay.addEventListener('click', () => {
            newClientModal.classList.remove('is-active');
            newClientForm.reset();
            editingClientId = null;
        });
    }

    if (cancelNewClient) {
        cancelNewClient.addEventListener('click', () => {
            newClientModal.classList.remove('is-active');
            newClientForm.reset();
            editingClientId = null;
        });
    }

    if (newClientForm) {
        newClientForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleNewClient();
        });
    }
    
    // ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && newClientModal.classList.contains('is-active')) {
            newClientModal.classList.remove('is-active');
            newClientForm.reset();
            editingClientId = null;
        }
    });
}

// Update Active Tab
function updateActiveTab() {
    statusTabs.forEach(tab => {
        if (tab.dataset.status === currentStatus) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

// Update View Toggle
function updateViewToggle() {
    viewToggles.forEach(btn => {
        if (btn.dataset.view === currentView) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Filter and Sort Clients
function getFilteredClients() {
    console.log('🔍 getFilteredClients() - Status:', currentStatus, 'Total data:', clientsData.length);
    let filtered = getClientsByStatus(currentStatus);
    console.log('🔍 After status filter:', filtered.length, 'clients');

    // Search filter
    if (currentSearch) {
        filtered = filtered.filter(client => {
            return (
                client.name.toLowerCase().includes(currentSearch) ||
                client.contact.name.toLowerCase().includes(currentSearch) ||
                client.contact.email.toLowerCase().includes(currentSearch) ||
                client.sector.toLowerCase().includes(currentSearch)
            );
        });
    }

    // Sector filter
    if (currentSector) {
        filtered = filtered.filter(client => 
            client.sector.toLowerCase().includes(currentSector)
        );
    }

    // Sort
    filtered.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'value':
                return b.stats.totalValue - a.stats.totalValue;
            case 'projects':
                return b.stats.projectsTotal - a.stats.projectsTotal;
            case 'recent':
                return new Date(b.since) - new Date(a.since);
            default:
                return 0;
        }
    });

    return filtered;
}

// Render Clients
function renderClients() {
    try {
        console.log('🎨 renderClients() called');
        
        if (!clientsContainer) {
            console.error('❌ clientsContainer not found!');
            return;
        }
        
        console.log('✅ clientsContainer found:', clientsContainer);
        
        const clients = getFilteredClients();
        console.log('📋 Filtered clients:', clients.length, 'Status:', currentStatus);
        
        if (clients.length === 0) {
            console.log('⚠️ No clients to render, showing empty state');
            renderEmptyState();
            return;
        }

        // Update container class
        clientsContainer.className = currentView === 'grid' ? 'clients-grid' : 'clients-list';
        console.log('📐 View mode:', currentView);

        // Render cards
        console.log('🔨 Generating HTML for', clients.length, 'clients...');
        const cardsHTML = clients.map(client => renderClientCard(client)).join('');
        console.log('📏 Generated HTML length:', cardsHTML.length, 'characters');
        
        clientsContainer.innerHTML = cardsHTML;
        console.log('✅ Rendered', clients.length, 'client cards to DOM');
        console.log('📊 Container now has', clientsContainer.children.length, 'children');

        // Animate cards
        animateCards();
    } catch (error) {
        console.error('❌ ERRORE in renderClients():', error);
        console.error('Stack:', error.stack);
    }
}

// Render Client Card
function renderClientCard(client) {
    const initials = getClientInitials(client.name);
    const gradient = getClientGradient(client.id);
    const listClass = currentView === 'list' ? 'client-card--list' : '';
    const favoriteClass = client.isFavorite ? 'active' : '';
    
    const statusBadgeClass = client.status === 'active' ? 'status-badge--active' : 
                             client.status === 'archived' ? 'status-badge--archived' : 
                             'status-badge--new';
    
    const statusText = client.status === 'active' ? '🟢 Attivo' : 
                       client.status === 'archived' ? '📦 Archiviato' : 
                       '🟡 Nuovo';

    return `
        <div class="client-card ${listClass}" data-id="${client.id}" onclick="openClient(${client.id})">
            <div class="card-header">
                <div class="client-logo" style="background: ${gradient}">
                    ${client.logo ? `<img src="${client.logo}" alt="${client.name}">` : initials}
                </div>
                <div class="client-name">
                    <h3>${client.name}</h3>
                    <span class="client-sector">${client.sector}</span>
                </div>
                <button class="favorite-btn ${favoriteClass}" onclick="toggleFavorite(event, ${client.id})" title="Preferito">
                    ${client.isFavorite ? '⭐' : '☆'}
                </button>
            </div>
            
            <div class="client-contact">
                <div class="contact-item">
                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                    <span>${client.contact.name} (${client.contact.role})</span>
                </div>
                <div class="contact-item">
                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="M2 8l10 6 10-6"/>
                    </svg>
                    <a href="mailto:${client.contact.email}" onclick="event.stopPropagation()">${client.contact.email}</a>
                </div>
                <div class="contact-item">
                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <a href="tel:${client.contact.phone}" onclick="event.stopPropagation()">${client.contact.phone}</a>
                </div>
            </div>
            
            <div class="client-stats">
                <div class="stat-item">
                    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                    </svg>
                    <div>
                        <span class="stat-value">${client.stats.projectsTotal}</span>
                        <span class="stat-label">Progetti</span>
                    </div>
                </div>
                <div class="stat-breakdown">
                    ${client.stats.projectsActive} attivi, ${client.stats.projectsCompleted} completati
                </div>
            </div>
            
            <div class="client-value">
                <div class="value-item">
                    <span class="label">Valore totale</span>
                    <span class="amount">${formatCurrency(client.stats.totalValue)}</span>
                </div>
                <div class="value-item">
                    <span class="label">Fatturato</span>
                    <span class="amount">${formatCurrency(client.stats.invoiced)}</span>
                    <span class="percentage">(${Math.round(client.stats.invoiced / client.stats.totalValue * 100)}%)</span>
                </div>
            </div>
            
            <div class="card-footer">
                <span class="status-badge ${statusBadgeClass}">${statusText}</span>
                <div class="card-actions">
                    <button class="btn btn--primary btn--sm" onclick="openClient(${client.id})">Apri</button>
                    <button class="btn-menu" onclick="openClientMenu(event, ${client.id})" title="Altre azioni">⋮</button>
                </div>
            </div>
        </div>
    `;
}

// Render Empty State
function renderEmptyState() {
    if (!clientsContainer) return;
    
    clientsContainer.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state__icon">🔍</div>
            <h3 class="empty-state__title">Nessun cliente trovato</h3>
            <p class="empty-state__text">Prova a modificare i filtri di ricerca</p>
            <button class="btn btn--primary" onclick="resetFilters()">Resetta Filtri</button>
        </div>
    `;
}

// Animate Cards
function animateCards() {
    const cards = document.querySelectorAll('.client-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Client Actions
function openClient(id) {
    window.location.href = `client-detail.html?id=${id}`;
}

function toggleFavorite(event, id) {
    event.stopPropagation();
    const client = getClientById(id);
    if (client) {
        client.isFavorite = !client.isFavorite;
        saveClients();
        renderClients();
        showToast(client.isFavorite ? '⭐ Aggiunto ai preferiti' : '☆ Rimosso dai preferiti', 'success');
    }
}

function openClientMenu(event, id) {
    event.stopPropagation();
    
    // Create context menu
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.cssText = `
        position: fixed;
        top: ${event.clientY}px;
        left: ${event.clientX}px;
        background: var(--bg-primary);
        border: 1px solid var(--border-primary);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-xl);
        z-index: 9999;
        min-width: 200px;
        padding: var(--space-2);
    `;
    
    menu.innerHTML = `
        <button class="menu-item" onclick="editClient(${id})">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Modifica
        </button>
        <button class="menu-item" onclick="duplicateClient(${id})">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            Duplica
        </button>
        <button class="menu-item" onclick="archiveClient(${id})">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="21 8 21 21 3 21 3 8"/>
                <rect x="1" y="3" width="22" height="5"/>
                <line x1="10" y1="12" x2="14" y2="12"/>
            </svg>
            Archivia
        </button>
        <hr style="margin: var(--space-2) 0; border: none; border-top: 1px solid var(--border-primary);">
        <button class="menu-item menu-item--danger" onclick="deleteClient(${id})">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            Elimina
        </button>
    `;
    
    document.body.appendChild(menu);
    
    // Close menu on click outside
    setTimeout(() => {
        const closeMenu = (e) => {
            if (!menu.contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        };
        document.addEventListener('click', closeMenu);
    }, 100);
}

function editClient(id) {
    const client = getClientById(id);
    if (!client) return;
    
    editingClientId = id;
    
    // Populate form with client data
    const form = newClientForm;
    form.querySelector('input[placeholder*="ABC Fashion"]').value = client.name;
    form.querySelector('input[placeholder*="S.r.l"]').value = client.legalName || '';
    
    const sectorSelect = form.querySelector('select');
    if (sectorSelect) {
        const sectorValue = client.sector.toLowerCase().includes('ecommerce') ? 'ecommerce' :
                           client.sector.toLowerCase().includes('fitness') ? 'fitness' :
                           client.sector.toLowerCase().includes('tech') ? 'tech' :
                           client.sector.toLowerCase().includes('fashion') ? 'fashion' :
                           client.sector.toLowerCase().includes('food') ? 'food' : '';
        sectorSelect.value = sectorValue;
    }
    
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
    if (inputs[2]) inputs[2].value = client.contact.name;
    if (inputs[3]) inputs[3].value = client.contact.role;
    if (form.querySelector('input[type="email"]')) form.querySelector('input[type="email"]').value = client.contact.email;
    if (form.querySelector('input[type="tel"]')) form.querySelector('input[type="tel"]').value = client.contact.phone;
    
    if (client.address) {
        const addressInputs = form.querySelectorAll('input');
        const streetInput = Array.from(addressInputs).find(i => i.placeholder.includes('Via Roma'));
        const cityInput = Array.from(addressInputs).find(i => i.placeholder.includes('Milano'));
        const zipInput = Array.from(addressInputs).find(i => i.placeholder.includes('20100'));
        
        if (streetInput) streetInput.value = client.address.street || '';
        if (cityInput) cityInput.value = client.address.city || '';
        if (zipInput) zipInput.value = client.address.zip || '';
    }
    
    // Change modal title
    const modalTitle = newClientModal.querySelector('h2');
    if (modalTitle) modalTitle.textContent = '✏️ Modifica Cliente';
    
    // Change button text
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = 'Salva Modifiche';
    
    newClientModal.classList.add('is-active');
}

function duplicateClient(id) {
    const client = getClientById(id);
    if (!client) return;
    
    const newClient = {
        ...JSON.parse(JSON.stringify(client)),
        id: Math.max(...clientsData.map(c => c.id)) + 1,
        name: `${client.name} (Copia)`,
        isFavorite: false,
        since: new Date().toISOString().split('T')[0]
    };
    
    clientsData.push(newClient);
    saveClients();
    renderClients();
    updatePageTitle();
    showToast(`Cliente duplicato: ${newClient.name}`, 'success');
}

function archiveClient(id) {
    const client = getClientById(id);
    if (!client) return;
    
    const action = client.status === 'active' ? 'archiviare' : 'ripristinare';
    if (confirm(`Vuoi ${action} questo cliente?`)) {
        client.status = client.status === 'active' ? 'archived' : 'active';
        saveClients();
        renderClients();
        updatePageTitle();
        showToast(`Cliente ${client.status === 'archived' ? 'archiviato' : 'ripristinato'}`, 'success');
    }
}

function deleteClient(id) {
    const client = getClientById(id);
    if (!client) return;
    
    if (confirm(`Eliminare definitivamente "${client.name}"?\n\nQuesta azione non può essere annullata.`)) {
        const index = clientsData.findIndex(c => c.id === id);
        if (index !== -1) {
            clientsData.splice(index, 1);
            saveClients();
            renderClients();
            updatePageTitle();
            showToast('Cliente eliminato', 'success');
        }
    }
}

function resetFilters() {
    currentSearch = '';
    currentSector = '';
    currentSort = 'name';
    if (searchInput) searchInput.value = '';
    if (filterSector) filterSector.value = '';
    if (filterSort) filterSort.value = 'name';
    renderClients();
}

function handleNewClient() {
    const form = newClientForm;
    
    // Get form values
    const name = form.querySelector('input[placeholder*="ABC Fashion"]').value.trim();
    const legalName = form.querySelector('input[placeholder*="S.r.l"]').value.trim();
    const sectorSelect = form.querySelector('select');
    const sector = sectorSelect ? sectorSelect.options[sectorSelect.selectedIndex].text : '';
    
    const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
    const contactName = inputs[2] ? inputs[2].value.trim() : '';
    const contactRole = inputs[3] ? inputs[3].value.trim() : '';
    const email = form.querySelector('input[type="email"]') ? form.querySelector('input[type="email"]').value.trim() : '';
    const phone = form.querySelector('input[type="tel"]') ? form.querySelector('input[type="tel"]').value.trim() : '';
    
    const addressInputs = form.querySelectorAll('input');
    const street = Array.from(addressInputs).find(i => i.placeholder.includes('Via Roma'))?.value.trim() || '';
    const city = Array.from(addressInputs).find(i => i.placeholder.includes('Milano'))?.value.trim() || '';
    const zip = Array.from(addressInputs).find(i => i.placeholder.includes('20100'))?.value.trim() || '';
    
    const notes = form.querySelector('textarea')?.value.trim() || '';
    
    if (!name) {
        showToast('Il nome del cliente è obbligatorio', 'danger');
        return;
    }
    
    if (editingClientId) {
        // Edit existing client
        const client = getClientById(editingClientId);
        if (client) {
            client.name = name;
            client.legalName = legalName || name;
            client.sector = sector;
            client.contact.name = contactName;
            client.contact.role = contactRole;
            client.contact.email = email;
            client.contact.phone = phone;
            client.address = { street, city, zip, country: 'Italia' };
            client.notes = notes;
            
            saveClients();
            renderClients();
            updatePageTitle();
            showToast(`Cliente "${name}" aggiornato con successo! ✅`, 'success');
        }
    } else {
        // Create new client
        const newClient = {
            id: Math.max(...clientsData.map(c => c.id), 0) + 1,
            name,
            legalName: legalName || name,
            logo: null,
            sector,
            status: 'active',
            contact: {
                name: contactName,
                role: contactRole,
                email: email,
                phone: phone,
                linkedin: null
            },
            address: {
                street,
                city,
                zip,
                country: 'Italia'
            },
            stats: {
                projectsTotal: 0,
                projectsActive: 0,
                projectsCompleted: 0,
                projectsPaused: 0,
                totalValue: 0,
                invoiced: 0,
                avgMargin: 0,
                satisfaction: 5.0
            },
            projects: [],
            since: new Date().toISOString().split('T')[0],
            notes: notes,
            tags: [],
            isFavorite: false
        };
        
        clientsData.push(newClient);
        saveClients();
        renderClients();
        updatePageTitle();
        showToast(`Cliente "${name}" creato con successo! 🎉`, 'success');
    }
    
    // Reset form and close modal
    newClientModal.classList.remove('is-active');
    newClientForm.reset();
    editingClientId = null;
    
    // Reset modal title and button
    const modalTitle = newClientModal.querySelector('h2');
    if (modalTitle) modalTitle.textContent = '👤 Nuovo Cliente';
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = 'Crea Cliente';
}

function updatePageTitle() {
    const pageTitle = document.querySelector('.page-title');
    if (pageTitle) {
        const total = clientsData.length;
        const active = clientsData.filter(c => c.status === 'active').length;
        const archived = clientsData.filter(c => c.status === 'archived').length;
        
        pageTitle.textContent = `👤 Clienti (${total})`;
        
        // Update tab counts
        statusTabs.forEach(tab => {
            const count = tab.querySelector('.count');
            if (count) {
                const status = tab.dataset.status;
                if (status === 'active') count.textContent = active;
                else if (status === 'archived') count.textContent = archived;
                else if (status === 'all') count.textContent = total;
            }
        });
    }
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 32px;
        right: 32px;
        padding: 16px 24px;
        background: var(--${type}-500);
        color: white;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 9999;
        animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// CSS for menu items
const style = document.createElement('style');
style.textContent = `
    .menu-item {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        width: 100%;
        padding: var(--space-2) var(--space-3);
        background: transparent;
        border: none;
        border-radius: var(--radius-sm);
        color: var(--text-primary);
        font-size: var(--text-sm);
        cursor: pointer;
        transition: all var(--transition-fast);
        text-align: left;
    }
    
    .menu-item:hover {
        background: var(--bg-secondary);
    }
    
    .menu-item--danger {
        color: var(--danger-600);
    }
    
    .menu-item--danger:hover {
        background: var(--danger-50);
    }
    
    .menu-item svg {
        flex-shrink: 0;
    }
`;
document.head.appendChild(style);


