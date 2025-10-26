/* ============================================
   ERP KAIZEN - INTERACTIONS
   JavaScript for UI Interactions & Animations
   ============================================ */

// ========== GLOBAL STATE ==========
let currentTheme = 'light';
let searchModalOpen = false;
let activePanel = null;
let keySequence = '';

// ========== DOM ELEMENTS ==========
const searchModal = document.getElementById('searchModal');
const searchOverlay = document.getElementById('searchOverlay');
const searchTrigger = document.getElementById('searchTrigger');
const searchInput = document.getElementById('searchInput');

const notificationBtn = document.getElementById('notificationBtn');
const notificationPanel = document.getElementById('notificationPanel');

const quickActionsBtn = document.getElementById('quickActionsBtn');
const quickActionsPanel = document.getElementById('quickActionsPanel');

const themeToggle = document.getElementById('themeToggle');
const shortcutsModal = document.getElementById('shortcutsModal');
const shortcutsOverlay = document.getElementById('shortcutsOverlay');
const closeShortcuts = document.getElementById('closeShortcuts');

// ========== UTILITY FUNCTIONS ==========
function closeAllPanels() {
  if (notificationPanel) notificationPanel.classList.remove('is-active');
  if (quickActionsPanel) quickActionsPanel.classList.remove('is-active');
  activePanel = null;
}

function togglePanel(panel) {
  const isActive = panel.classList.contains('is-active');
  closeAllPanels();
  if (!isActive) {
    panel.classList.add('is-active');
    activePanel = panel;
  }
}

function openSearchModal() {
  if (searchModal) {
    searchModal.classList.add('is-active');
    searchModalOpen = true;
    setTimeout(() => {
      if (searchInput) searchInput.focus();
    }, 100);
  }
}

function closeSearchModal() {
  if (searchModal) {
    searchModal.classList.remove('is-active');
    searchModalOpen = false;
    if (searchInput) searchInput.value = '';
  }
}

function openShortcutsModal() {
  if (shortcutsModal) {
    shortcutsModal.classList.add('is-active');
  }
}

function closeShortcutsModal() {
  if (shortcutsModal) {
    shortcutsModal.classList.remove('is-active');
  }
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  // Save to localStorage
  localStorage.setItem('theme', currentTheme);
  
  // Add animation effect
  document.body.style.transition = 'background-color 0.3s ease';
}

function showNotification(message, type = 'info') {
  // Create notification toast
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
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
  
  document.body.appendChild(toast);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ========== EVENT LISTENERS ==========

// Search Modal
if (searchTrigger) {
  searchTrigger.addEventListener('click', openSearchModal);
}

if (searchOverlay) {
  searchOverlay.addEventListener('click', closeSearchModal);
}

// Notification Panel
if (notificationBtn) {
  notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePanel(notificationPanel);
  });
}

// Quick Actions Panel
if (quickActionsBtn) {
  quickActionsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePanel(quickActionsPanel);
  });
}

// Theme Toggle
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// Shortcuts Modal
if (closeShortcuts) {
  closeShortcuts.addEventListener('click', closeShortcutsModal);
}

if (shortcutsOverlay) {
  shortcutsOverlay.addEventListener('click', closeShortcutsModal);
}

// Close panels when clicking outside
document.addEventListener('click', (e) => {
  if (activePanel && !e.target.closest('.dropdown-panel') && !e.target.closest('.icon-btn')) {
    closeAllPanels();
  }
});

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
  const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  const modKey = isMac ? e.metaKey : e.ctrlKey;
  
  // Cmd/Ctrl + K: Open search
  if (modKey && e.key === 'k') {
    e.preventDefault();
    openSearchModal();
    return;
  }
  
  // Cmd/Ctrl + /: Show shortcuts
  if (modKey && e.key === '/') {
    e.preventDefault();
    openShortcutsModal();
    return;
  }
  
  // Cmd/Ctrl + B: Toggle sidebar (placeholder)
  if (modKey && e.key === 'b') {
    e.preventDefault();
    showNotification('Sidebar toggle (not implemented in prototype)', 'info');
    return;
  }
  
  // Cmd/Ctrl + N: New task
  if (modKey && e.key === 'n') {
    e.preventDefault();
    showNotification('Nuovo task (not implemented in prototype)', 'success');
    return;
  }
  
  // Escape: Close modals and panels
  if (e.key === 'Escape') {
    if (searchModalOpen) {
      closeSearchModal();
    } else if (shortcutsModal && shortcutsModal.classList.contains('is-active')) {
      closeShortcutsModal();
    } else if (activePanel) {
      closeAllPanels();
    }
    return;
  }
  
  // G key sequence for navigation
  if (e.key === 'g' && !e.ctrlKey && !e.metaKey && !searchModalOpen) {
    if (keySequence === '') {
      keySequence = 'g';
      setTimeout(() => {
        keySequence = '';
      }, 1000);
    } else if (keySequence === 'g') {
      keySequence = '';
    }
    return;
  }
  
  // Handle G + X sequences
  if (keySequence === 'g' && !searchModalOpen) {
    keySequence = '';
    
    switch (e.key) {
      case 'd':
        showNotification('Navigazione a Dashboard', 'info');
        break;
      case 'p':
        showNotification('Navigazione a Progetti', 'info');
        break;
      case 'k':
        showNotification('Navigazione a Kaizen', 'info');
        break;
      case 't':
        showNotification('Navigazione a Team', 'info');
        break;
    }
  }
});

// ========== TASK CARD INTERACTIONS ==========
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const btnText = this.textContent.trim();
    
    // Handle different button actions
    if (btnText.includes('Start')) {
      animateTaskStart(this);
      showNotification('Task avviato! Buon lavoro! 🚀', 'success');
    } else if (btnText.includes('Complete') || btnText.includes('Approva')) {
      animateTaskComplete(this);
      showNotification('Ottimo lavoro! Task completato ✅', 'success');
    } else if (btnText.includes('Review')) {
      showNotification('Apertura review...', 'info');
    } else if (btnText.includes('Reject')) {
      showNotification('Task rifiutato. Feedback richiesto.', 'warning');
    }
  });
});

// ========== ANIMATIONS ==========
function animateTaskStart(button) {
  const card = button.closest('.task-card');
  if (card) {
    card.style.transition = 'all 0.3s ease';
    card.style.transform = 'scale(0.98)';
    card.style.opacity = '0.8';
    setTimeout(() => {
      card.style.transform = 'scale(1)';
      card.style.opacity = '1';
    }, 200);
  }
}

function animateTaskComplete(button) {
  const card = button.closest('.task-card');
  if (card) {
    // Flash green
    card.style.transition = 'all 0.4s ease';
    card.style.backgroundColor = 'var(--success-50)';
    card.style.transform = 'scale(1.02)';
    
    setTimeout(() => {
      card.style.transform = 'scale(1)';
      setTimeout(() => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(20px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 400);
      }, 200);
    }, 300);
  }
}

// ========== PROJECT CARD HOVER EFFECTS ==========
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transition = 'all 0.2s ease';
  });
});

// ========== STAT CARD ANIMATIONS ==========
function animateStatCards() {
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      card.style.transition = 'all 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

// ========== SEARCH FUNCTIONALITY ==========
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    // Placeholder for search functionality
    console.log('Searching for:', query);
  });
}

// ========== INIT ON PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
  // Load theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);
  }
  
  // Animate stat cards on load
  setTimeout(animateStatCards, 100);
  
  // Add smooth scroll behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  console.log('🚀 ERP Kaizen Dashboard Loaded');
  console.log('💡 Try these shortcuts:');
  console.log('   • Cmd/Ctrl + K: Global search');
  console.log('   • Cmd/Ctrl + /: Show all shortcuts');
  console.log('   • G then D/P/K/T: Quick navigation');
  console.log('   • Esc: Close modals');
});

// ========== PERFORMANCE OPTIMIZATIONS ==========
// Debounce function for search
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Lazy load for images (if needed)
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img.lazy').forEach(img => {
    imageObserver.observe(img);
  });
}

// ========== ACCESSIBILITY ==========
// Trap focus in modals
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  });
}

if (searchModal) {
  trapFocus(searchModal);
}

if (shortcutsModal) {
  trapFocus(shortcutsModal);
}

// ========== ANALYTICS (Placeholder) ==========
function trackEvent(category, action, label) {
  console.log('Analytics:', { category, action, label });
  // Integrate with your analytics solution here
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    trackEvent('Button', 'Click', this.textContent.trim());
  });
});

// ========== PWA SUPPORT (Placeholder) ==========
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registered'))
    //   .catch(err => console.log('Service Worker registration failed'));
  });
}



