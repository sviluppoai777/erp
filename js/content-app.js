/* ============================================
   ERP KAIZEN - CONTENT MANAGEMENT
   Content calendar, kanban and published archive
   ============================================ */

// Mock Data
const contentData = [
    {
        id: 1,
        title: "10 Trend Moda Primavera 2025",
        type: "blog",
        status: "published",
        author: "Sara Bianchi",
        project: "ABC Fashion",
        publishDate: "2025-01-10",
        thumbnail: "📝",
        views: 1250,
        engagement: 85,
        description: "Guida completa ai trend moda della nuova stagione"
    },
    {
        id: 2,
        title: "Post Instagram - Nuovo Prodotto",
        type: "social",
        status: "approved",
        author: "Anna Neri",
        project: "ABC Fashion",
        publishDate: "2025-01-15",
        thumbnail: "📱",
        description: "Post lancio nuova collezione"
    },
    {
        id: 3,
        title: "Video Tutorial Fitness",
        type: "video",
        status: "review",
        author: "Marco Rossi",
        project: "FitCorp",
        publishDate: "2025-01-18",
        thumbnail: "🎥",
        description: "Tutorial esercizi per principianti"
    },
    {
        id: 4,
        title: "Email Newsletter Gennaio",
        type: "email",
        status: "draft",
        author: "Luca Verdi",
        project: "ABC Fashion",
        publishDate: "2025-01-20",
        thumbnail: "📧",
        description: "Newsletter mensile con offerte"
    },
    {
        id: 5,
        title: "Landing Page Promo",
        type: "landing",
        status: "idea",
        author: "Sara Bianchi",
        project: "StartupX",
        publishDate: "2025-01-25",
        thumbnail: "🌐",
        description: "Landing page per campagna Q1"
    },
    {
        id: 6,
        title: "Guida Nutrizione Sportiva",
        type: "blog",
        status: "published",
        author: "Marco Rossi",
        project: "FitCorp",
        publishDate: "2025-01-05",
        thumbnail: "📝",
        views: 890,
        engagement: 72,
        description: "Articolo completo su nutrizione e performance"
    },
    {
        id: 7,
        title: "Reel Instagram - Workout",
        type: "social",
        status: "published",
        author: "Anna Neri",
        project: "FitCorp",
        publishDate: "2025-01-08",
        thumbnail: "📱",
        views: 2340,
        engagement: 156,
        description: "Workout veloce 10 minuti"
    },
    {
        id: 8,
        title: "Case Study E-commerce Success",
        type: "blog",
        status: "draft",
        author: "Sara Bianchi",
        project: "ABC Fashion",
        publishDate: "2025-01-22",
        thumbnail: "📝",
        description: "Analisi risultati campagna Q4"
    }
];

// Current state
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let currentView = 'calendar';

// DOM Elements
const calendarGrid = document.getElementById('calendarGrid');
const calendarTitle = document.getElementById('calendarTitle');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const todayBtn = document.getElementById('todayBtn');
const kanbanBoard = document.getElementById('kanbanBoard');
const publishedGrid = document.getElementById('publishedGrid');
const viewToggles = document.querySelectorAll('.view-toggle__btn');
const contentTabs = document.querySelectorAll('.content-tab');
const newContentBtn = document.getElementById('newContentBtn');
const newContentModal = document.getElementById('newContentModal');
const newContentOverlay = document.getElementById('newContentOverlay');
const cancelNewContent = document.getElementById('cancelNewContent');
const newContentForm = document.getElementById('newContentForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderCalendar();
    renderKanban();
    renderPublished();
    
    console.log('📝 Content management loaded');
});

// Event Listeners
function setupEventListeners() {
    // Calendar navigation
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        });
    }

    if (todayBtn) {
        todayBtn.addEventListener('click', () => {
            currentMonth = new Date().getMonth();
            currentYear = new Date().getFullYear();
            renderCalendar();
        });
    }

    // View toggle
    viewToggles.forEach(btn => {
        btn.addEventListener('click', function() {
            const view = this.dataset.view;
            viewToggles.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (view === 'calendar') {
                showTab('calendar');
            } else if (view === 'kanban') {
                showTab('wip');
            }
        });
    });

    // Tabs
    contentTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            showTab(tabName);
        });
    });

    // New content modal
    if (newContentBtn) {
        newContentBtn.addEventListener('click', () => {
            newContentModal.classList.add('is-active');
        });
    }

    if (newContentOverlay) {
        newContentOverlay.addEventListener('click', () => {
            newContentModal.classList.remove('is-active');
        });
    }

    if (cancelNewContent) {
        cancelNewContent.addEventListener('click', () => {
            newContentModal.classList.remove('is-active');
        });
    }

    if (newContentForm) {
        newContentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleNewContent();
        });
    }
}

// Show Tab
function showTab(tabName) {
    contentTabs.forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    const tab = document.querySelector(`[data-tab="${tabName}"]`);
    const content = document.getElementById(`tab-${tabName}`);
    
    if (tab) tab.classList.add('active');
    if (content) content.classList.add('active');
}

// Render Calendar
function renderCalendar() {
    const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
                       'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    const dayNames = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
    
    // Update title
    if (calendarTitle) {
        calendarTitle.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    // Calculate calendar days
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const prevLastDay = new Date(currentYear, currentMonth, 0);
    
    const firstDayIndex = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    const lastDayIndex = lastDay.getDay() === 0 ? 6 : lastDay.getDay() - 1;
    const lastDayDate = lastDay.getDate();
    const prevLastDayDate = prevLastDay.getDate();
    
    let html = '';
    
    // Day headers
    dayNames.forEach(day => {
        html += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Previous month days
    for (let i = firstDayIndex; i > 0; i--) {
        html += `<div class="calendar-day other-month">
            <div class="day-number">${prevLastDayDate - i + 1}</div>
        </div>`;
    }
    
    // Current month days
    const today = new Date();
    for (let i = 1; i <= lastDayDate; i++) {
        const date = new Date(currentYear, currentMonth, i);
        const isToday = date.toDateString() === today.toDateString();
        const todayClass = isToday ? 'today' : '';
        
        // Get events for this day
        const events = getEventsForDate(date);
        const eventsHtml = events.map(event => {
            const statusClass = `calendar-event--${event.status}`;
            const typeIcon = getTypeIcon(event.type);
            return `<div class="calendar-event ${statusClass}" onclick="openContent(${event.id})" title="${event.title}">
                ${typeIcon} ${event.title.substring(0, 20)}${event.title.length > 20 ? '...' : ''}
            </div>`;
        }).join('');
        
        html += `<div class="calendar-day ${todayClass}">
            <div class="day-number">${i}</div>
            ${eventsHtml}
        </div>`;
    }
    
    // Next month days
    const remainingDays = 6 - lastDayIndex;
    for (let i = 1; i <= remainingDays; i++) {
        html += `<div class="calendar-day other-month">
            <div class="day-number">${i}</div>
        </div>`;
    }
    
    if (calendarGrid) {
        calendarGrid.innerHTML = html;
    }
}

// Get events for specific date
function getEventsForDate(date) {
    const dateStr = date.toISOString().split('T')[0];
    return contentData.filter(content => content.publishDate === dateStr);
}

// Render Kanban
function renderKanban() {
    const columns = [
        { id: 'idea', title: '💡 Idea', color: 'var(--gray-400)' },
        { id: 'draft', title: '📝 Bozza', color: 'var(--info-500)' },
        { id: 'review', title: '👀 Review', color: 'var(--warning-500)' },
        { id: 'approved', title: '✅ Approvato', color: 'var(--success-500)' }
    ];
    
    let html = '';
    
    columns.forEach(column => {
        const cards = contentData.filter(c => c.status === column.id);
        
        html += `
            <div class="kanban-column">
                <div class="kanban-header">
                    <div class="kanban-title">
                        ${column.title}
                        <span class="kanban-count">${cards.length}</span>
                    </div>
                </div>
                <div class="kanban-cards">
                    ${cards.map(card => renderContentCard(card)).join('')}
                </div>
            </div>
        `;
    });
    
    if (kanbanBoard) {
        kanbanBoard.innerHTML = html;
    }
}

// Render Content Card
function renderContentCard(content) {
    const typeIcon = getTypeIcon(content.type);
    const typeLabel = getTypeLabel(content.type);
    
    return `
        <div class="content-card" onclick="openContent(${content.id})">
            <div class="content-thumbnail">${content.thumbnail}</div>
            <span class="content-type-badge">${typeIcon} ${typeLabel}</span>
            <h3 class="content-title">${content.title}</h3>
            <div class="content-meta">
                <span>📅 ${formatDate(content.publishDate)}</span>
                ${content.project ? `<span>📁 ${content.project}</span>` : ''}
            </div>
            <div class="content-footer">
                <div class="content-author">
                    <div class="author-avatar">${getInitials(content.author)}</div>
                    <span style="font-size: var(--text-xs);">${content.author}</span>
                </div>
            </div>
        </div>
    `;
}

// Render Published
function renderPublished() {
    const published = contentData.filter(c => c.status === 'published');
    
    let html = published.map(content => {
        const typeIcon = getTypeIcon(content.type);
        const typeLabel = getTypeLabel(content.type);
        
        return `
            <div class="published-card" onclick="openContent(${content.id})">
                <div class="published-thumbnail">${content.thumbnail}</div>
                <div class="published-content">
                    <span class="content-type-badge">${typeIcon} ${typeLabel}</span>
                    <h3 class="content-title">${content.title}</h3>
                    <div class="content-meta">
                        <span>📅 ${formatDate(content.publishDate)}</span>
                        <span>✍️ ${content.author}</span>
                        ${content.project ? `<span>📁 ${content.project}</span>` : ''}
                    </div>
                    <p style="font-size: var(--text-sm); color: var(--text-secondary); margin-top: var(--space-2);">
                        ${content.description}
                    </p>
                    <div class="published-stats">
                        <div class="stat-item">
                            <span>👁️</span>
                            <span class="stat-value">${content.views || 0}</span>
                            <span>views</span>
                        </div>
                        <div class="stat-item">
                            <span>❤️</span>
                            <span class="stat-value">${content.engagement || 0}</span>
                            <span>engagement</span>
                        </div>
                        <div class="stat-item">
                            <span>💬</span>
                            <span class="stat-value">${Math.floor((content.engagement || 0) / 5)}</span>
                            <span>comments</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    if (!html) {
        html = `
            <div style="grid-column: 1 / -1; text-align: center; padding: var(--space-12); color: var(--text-secondary);">
                <div style="font-size: 4rem; margin-bottom: var(--space-4);">📝</div>
                <h3 style="font-size: var(--text-xl); margin-bottom: var(--space-2);">Nessun contenuto pubblicato</h3>
                <p>I contenuti pubblicati appariranno qui</p>
            </div>
        `;
    }
    
    if (publishedGrid) {
        publishedGrid.innerHTML = html;
    }
}

// Helper Functions
function getTypeIcon(type) {
    const icons = {
        blog: '📝',
        social: '📱',
        video: '🎥',
        email: '📧',
        landing: '🌐'
    };
    return icons[type] || '📄';
}

function getTypeLabel(type) {
    const labels = {
        blog: 'Blog Post',
        social: 'Social Media',
        video: 'Video',
        email: 'Email',
        landing: 'Landing Page'
    };
    return labels[type] || 'Contenuto';
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}

function openContent(id) {
    showToast(`Apertura contenuto ${id}...`, 'info');
}

function handleNewContent() {
    showToast('Contenuto creato con successo! 🎉', 'success');
    newContentModal.classList.remove('is-active');
    newContentForm.reset();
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







