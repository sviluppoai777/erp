/* ============================================
   ERP KAIZEN - ADVANCED JAVASCRIPT
   Drag&Drop, Timer, Comments, Charts
   ============================================ */

// ========== DRAG & DROP SYSTEM ==========
class DragDropManager {
  constructor() {
    this.draggedElement = null;
    this.sourceColumn = null;
    this.init();
  }

  init() {
    this.setupDraggables();
    this.setupDropZones();
  }

  setupDraggables() {
    document.querySelectorAll('.draggable, .kanban-card').forEach(card => {
      card.setAttribute('draggable', 'true');
      
      card.addEventListener('dragstart', (e) => {
        this.draggedElement = e.target;
        this.sourceColumn = e.target.closest('.kanban-column__body');
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.innerHTML);
      });

      card.addEventListener('dragend', (e) => {
        e.target.classList.remove('dragging');
        document.querySelectorAll('.drag-over').forEach(el => {
          el.classList.remove('drag-over');
        });
      });
    });
  }

  setupDropZones() {
    document.querySelectorAll('.kanban-column__body').forEach(column => {
      column.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        const afterElement = this.getDragAfterElement(column, e.clientY);
        if (this.draggedElement && afterElement == null) {
          column.appendChild(this.draggedElement);
        } else if (this.draggedElement && afterElement) {
          column.insertBefore(this.draggedElement, afterElement);
        }
      });

      column.addEventListener('dragenter', (e) => {
        e.preventDefault();
        column.classList.add('drag-over');
      });

      column.addEventListener('dragleave', (e) => {
        if (e.target === column) {
          column.classList.remove('drag-over');
        }
      });

      column.addEventListener('drop', (e) => {
        e.preventDefault();
        column.classList.remove('drag-over');
        
        if (this.draggedElement) {
          this.handleDrop(column);
        }
      });
    });
  }

  getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.kanban-card:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      
      if (offset < 0 && offset > closest.offset) {
        return { offset: offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  handleDrop(targetColumn) {
    const newStatus = targetColumn.closest('.kanban-column').querySelector('h3').textContent.trim();
    console.log(`Card moved to: ${newStatus}`);
    
    // Show notification
    showToast(`Task spostato in "${newStatus}"`, 'success');
    
    // Update card appearance based on column
    if (newStatus.includes('DONE')) {
      this.draggedElement.classList.add('kanban-card--done');
    } else {
      this.draggedElement.classList.remove('kanban-card--done');
    }
  }
}

// ========== TASK TIMER SYSTEM ==========
class TaskTimer {
  constructor(taskId) {
    this.taskId = taskId;
    this.startTime = null;
    this.elapsedTime = 0;
    this.interval = null;
    this.isRunning = false;
  }

  start() {
    if (!this.isRunning) {
      this.startTime = Date.now() - this.elapsedTime;
      this.interval = setInterval(() => this.update(), 1000);
      this.isRunning = true;
      showToast('Timer avviato! ⏱️', 'info');
    }
  }

  stop() {
    if (this.isRunning) {
      clearInterval(this.interval);
      this.elapsedTime = Date.now() - this.startTime;
      this.isRunning = false;
      showToast(`Timer fermato: ${this.formatTime(this.elapsedTime)}`, 'info');
    }
  }

  reset() {
    this.stop();
    this.elapsedTime = 0;
    this.updateDisplay();
    showToast('Timer resettato', 'info');
  }

  update() {
    this.elapsedTime = Date.now() - this.startTime;
    this.updateDisplay();
  }

  updateDisplay() {
    const display = document.querySelector(`[data-timer-id="${this.taskId}"]`);
    if (display) {
      display.textContent = this.formatTime(this.elapsedTime);
    }
  }

  formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m ${seconds}s`;
    }
  }
}

// ========== COMMENTS SYSTEM ==========
class CommentsManager {
  constructor() {
    this.comments = {};
    this.init();
  }

  init() {
    document.querySelectorAll('.comments-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        const commentsList = toggle.nextElementSibling;
        if (commentsList && commentsList.classList.contains('comments-list')) {
          commentsList.classList.toggle('is-expanded');
          const icon = toggle.querySelector('svg') || toggle;
          if (commentsList.classList.contains('is-expanded')) {
            toggle.textContent = toggle.textContent.replace('Mostra', 'Nascondi');
          } else {
            toggle.textContent = toggle.textContent.replace('Nascondi', 'Mostra');
          }
        }
      });
    });

    // Setup comment input handlers
    document.querySelectorAll('.comment-input').forEach(input => {
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.addComment(input);
        }
      });
    });
  }

  addComment(input) {
    const text = input.value.trim();
    if (!text) return;

    const commentsList = input.closest('.comments-section').querySelector('.comments-list');
    const comment = this.createCommentElement(text, 'Tu', 'adesso');
    
    commentsList.insertBefore(comment, commentsList.firstChild);
    input.value = '';
    
    showToast('Commento aggiunto ✅', 'success');
  }

  createCommentElement(text, author, time) {
    const comment = document.createElement('div');
    comment.className = 'comment';
    comment.innerHTML = `
      <div class="comment__avatar">${author.substring(0, 2).toUpperCase()}</div>
      <div class="comment__content">
        <div class="comment__header">
          <span class="comment__author">${author}</span>
          <span class="comment__time">${time}</span>
        </div>
        <p class="comment__text">${text}</p>
      </div>
    `;
    return comment;
  }
}

// ========== LOADING STATES ==========
function showLoading(container) {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = '<div class="spinner"></div>';
  container.style.position = 'relative';
  container.appendChild(overlay);
  return overlay;
}

function hideLoading(overlay) {
  if (overlay && overlay.parentElement) {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 200);
  }
}

// ========== EMPTY STATES ==========
function showEmptyState(container, config = {}) {
  const {
    icon = '📭',
    title = 'Nessun elemento',
    description = 'Non ci sono elementi da mostrare',
    actionText = 'Aggiungi',
    onAction = null
  } = config;

  const emptyState = document.createElement('div');
  emptyState.className = 'empty-state';
  emptyState.innerHTML = `
    <div class="empty-state__icon">${icon}</div>
    <h3 class="empty-state__title">${title}</h3>
    <p class="empty-state__description">${description}</p>
    ${onAction ? `<button class="btn btn--primary empty-state__action">${actionText}</button>` : ''}
  `;

  if (onAction) {
    emptyState.querySelector('.empty-state__action').addEventListener('click', onAction);
  }

  container.innerHTML = '';
  container.appendChild(emptyState);
}

// ========== ERROR HANDLING ==========
function showError(container, message, onRetry = null) {
  const errorBanner = document.createElement('div');
  errorBanner.className = 'error-banner';
  errorBanner.innerHTML = `
    <div class="error-banner__icon">⚠️</div>
    <div class="error-banner__content">
      <h4 class="error-banner__title">Errore</h4>
      <p class="error-banner__message">${message}</p>
    </div>
    <div class="error-banner__actions">
      ${onRetry ? '<button class="btn btn--danger btn--sm retry-btn">🔄 Riprova</button>' : ''}
      <button class="btn btn--ghost btn--sm dismiss-btn">✕ Chiudi</button>
    </div>
  `;

  if (onRetry) {
    errorBanner.querySelector('.retry-btn').addEventListener('click', () => {
      errorBanner.remove();
      onRetry();
    });
  }

  errorBanner.querySelector('.dismiss-btn').addEventListener('click', () => {
    errorBanner.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => errorBanner.remove(), 300);
  });

  container.insertBefore(errorBanner, container.firstChild);
}

// ========== TOAST NOTIFICATIONS ==========
function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  
  const colors = {
    success: 'var(--success-500)',
    error: 'var(--danger-500)',
    warning: 'var(--warning-500)',
    info: 'var(--info-500)'
  };

  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    padding: 16px 24px;
    background: ${colors[type] || colors.info};
    color: white;
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    z-index: 9999;
    animation: slideUp 0.3s ease;
    font-size: 14px;
    font-weight: 500;
    max-width: 400px;
  `;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ========== SKELETON LOADERS ==========
function createSkeleton(type = 'card') {
  const skeleton = document.createElement('div');
  skeleton.className = `skeleton skeleton-${type}`;
  return skeleton;
}

function showSkeletonCards(container, count = 3) {
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    container.appendChild(createSkeleton('card'));
  }
}

// ========== ATTACHMENTS SYSTEM ==========
class AttachmentsManager {
  constructor() {
    this.attachments = [];
    this.init();
  }

  init() {
    document.querySelectorAll('.attachment-upload-btn').forEach(btn => {
      btn.addEventListener('click', () => this.uploadFile());
    });

    document.querySelectorAll('.attachment-action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = btn.dataset.action;
        const attachmentId = btn.closest('.attachment-item').dataset.id;
        this.handleAction(action, attachmentId);
      });
    });
  }

  uploadFile() {
    // Simulate file upload
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    
    input.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      files.forEach(file => this.processFile(file));
    });
    
    input.click();
  }

  processFile(file) {
    console.log('Processing file:', file.name);
    showToast(`File "${file.name}" caricato ✅`, 'success');
    
    // Add to attachments list (in real app, upload to server first)
    this.attachments.push({
      id: Date.now(),
      name: file.name,
      size: this.formatFileSize(file.size),
      type: file.type
    });
  }

  handleAction(action, attachmentId) {
    switch(action) {
      case 'download':
        showToast('Download avviato...', 'info');
        break;
      case 'delete':
        if (confirm('Eliminare questo allegato?')) {
          showToast('Allegato eliminato', 'success');
        }
        break;
    }
  }

  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }
}

// ========== CHARTS HELPER ==========
function initializeCharts() {
  // Placeholder for Chart.js initialization
  // In production, use Chart.js library
  console.log('Charts initialization placeholder');
  console.log('Install Chart.js: npm install chart.js');
  console.log('Then use: new Chart(ctx, config)');
}

// ========== FILTERS SYSTEM ==========
class FiltersManager {
  constructor() {
    this.activeFilters = {};
    this.init();
  }

  init() {
    document.querySelectorAll('[data-filter]').forEach(filterBtn => {
      filterBtn.addEventListener('click', (e) => {
        const filterType = e.target.dataset.filter;
        const filterValue = e.target.dataset.filterValue;
        this.toggleFilter(filterType, filterValue);
        this.applyFilters();
      });
    });
  }

  toggleFilter(type, value) {
    if (!this.activeFilters[type]) {
      this.activeFilters[type] = [];
    }

    const index = this.activeFilters[type].indexOf(value);
    if (index > -1) {
      this.activeFilters[type].splice(index, 1);
    } else {
      this.activeFilters[type].push(value);
    }
  }

  applyFilters() {
    console.log('Active filters:', this.activeFilters);
    // Implement filtering logic based on your data structure
    showToast('Filtri applicati', 'info');
  }

  clearFilters() {
    this.activeFilters = {};
    this.applyFilters();
  }
}

// ========== SWIM LANES ==========
function initSwimLanes() {
  document.querySelectorAll('.swim-lane__header').forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      body.classList.toggle('collapsed');
      
      const icon = header.querySelector('.collapse-icon');
      if (icon) {
        icon.textContent = body.classList.contains('collapsed') ? '▶' : '▼';
      }
    });
  });
}

// ========== AUTO-SAVE ==========
class AutoSave {
  constructor(saveCallback, interval = 30000) {
    this.saveCallback = saveCallback;
    this.interval = interval;
    this.isDirty = false;
    this.saveTimer = null;
    this.init();
  }

  init() {
    // Watch for changes in form inputs
    document.querySelectorAll('input, textarea, select').forEach(el => {
      el.addEventListener('input', () => this.markDirty());
    });

    // Save on visibility change (tab switch)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.isDirty) {
        this.save();
      }
    });

    // Save before unload
    window.addEventListener('beforeunload', (e) => {
      if (this.isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }

  markDirty() {
    this.isDirty = true;
    this.scheduleSave();
  }

  scheduleSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), this.interval);
  }

  async save() {
    if (!this.isDirty) return;

    try {
      await this.saveCallback();
      this.isDirty = false;
      console.log('Auto-saved successfully');
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all systems
  if (document.querySelector('.kanban-card')) {
    new DragDropManager();
  }

  if (document.querySelector('.comments-section')) {
    new CommentsManager();
  }

  if (document.querySelector('.attachment-upload-btn')) {
    new AttachmentsManager();
  }

  if (document.querySelector('.swim-lane')) {
    initSwimLanes();
  }

  console.log('🚀 Advanced features loaded');
});

// Export for use in other scripts
window.ERPKaizen = {
  DragDropManager,
  TaskTimer,
  CommentsManager,
  AttachmentsManager,
  FiltersManager,
  AutoSave,
  showLoading,
  hideLoading,
  showEmptyState,
  showError,
  showToast,
  createSkeleton,
  showSkeletonCards,
  initializeCharts
};







