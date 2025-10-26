// Firebase Integration Module
// Main module that integrates all Firebase services

import './firebase-config.js';
import './firebase-auth.js';
import './firebase-firestore.js';
import './firebase-storage.js';

class FirebaseIntegration {
  constructor() {
    this.auth = window.AuthManager;
    this.firestore = window.FirestoreManager;
    this.storage = window.StorageManager;
    this.initialized = false;
  }

  // Initialize Firebase integration
  async init() {
    try {
      console.log('🔥 Initializing Firebase integration...');
      
      // Wait for auth to be ready
      await new Promise((resolve) => {
        if (this.auth.getCurrentUser() !== undefined) {
          resolve();
        } else {
          this.auth.addAuthListener(() => resolve());
        }
      });
      
      this.initialized = true;
      console.log('✅ Firebase integration initialized successfully');
      
      // Initialize UI based on auth state
      this.initializeUI();
      
      return { success: true };
    } catch (error) {
      console.error('❌ Error initializing Firebase:', error);
      return { success: false, error: error.message };
    }
  }

  // Initialize UI components
  initializeUI() {
    // Add login/logout functionality to existing UI
    this.setupAuthUI();
    
    // Setup real-time data listeners
    this.setupRealtimeListeners();
    
    // Setup file upload handlers
    this.setupFileUploadHandlers();
  }

  // Setup authentication UI
  setupAuthUI() {
    // Add login modal if it doesn't exist
    if (!document.getElementById('loginModal')) {
      this.createLoginModal();
    }
    
    // Add logout functionality to user menu
    const userMenu = document.getElementById('userMenuBtn');
    if (userMenu) {
      userMenu.addEventListener('click', () => {
        this.showUserMenu();
      });
    }
  }

  // Create login modal
  createLoginModal() {
    const modalHTML = `
      <div class="modal" id="loginModal">
        <div class="modal__overlay" id="loginOverlay"></div>
        <div class="modal__content">
          <div class="login-form">
            <h2>🔐 Accedi al tuo account</h2>
            
            <form id="loginForm">
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" id="loginEmail" required>
              </div>
              
              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-input" id="loginPassword" required>
              </div>
              
              <div class="modal-actions">
                <button type="button" class="btn btn--secondary" id="cancelLogin">Annulla</button>
                <button type="submit" class="btn btn--primary">Accedi</button>
              </div>
            </form>
            
            <div class="login-links">
              <button class="btn btn--ghost" id="showRegister">Crea nuovo account</button>
              <button class="btn btn--ghost" id="showForgotPassword">Password dimenticata?</button>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    this.setupLoginHandlers();
  }

  // Setup login form handlers
  setupLoginHandlers() {
    const loginForm = document.getElementById('loginForm');
    const loginModal = document.getElementById('loginModal');
    const loginOverlay = document.getElementById('loginOverlay');
    const cancelLogin = document.getElementById('cancelLogin');
    const showRegister = document.getElementById('showRegister');
    const showForgotPassword = document.getElementById('showForgotPassword');
    
    // Login form submission
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      
      const result = await this.auth.login(email, password);
      
      if (result.success) {
        this.hideLoginModal();
        this.showToast('Login effettuato con successo!', 'success');
      } else {
        this.showToast(`Errore login: ${result.error}`, 'error');
      }
    });
    
    // Close modal handlers
    cancelLogin.addEventListener('click', () => this.hideLoginModal());
    loginOverlay.addEventListener('click', () => this.hideLoginModal());
    
    // Register and forgot password handlers
    showRegister.addEventListener('click', () => this.showRegisterModal());
    showForgotPassword.addEventListener('click', () => this.showForgotPasswordModal());
  }

  // Show login modal
  showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
      modal.classList.add('is-active');
    }
  }

  // Hide login modal
  hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
      modal.classList.remove('is-active');
    }
  }

  // Show user menu dropdown
  showUserMenu() {
    if (!this.auth.isLoggedIn()) {
      this.showLoginModal();
      return;
    }
    
    // Create user menu dropdown
    const userMenu = document.getElementById('userMenuBtn');
    const rect = userMenu.getBoundingClientRect();
    
    const dropdownHTML = `
      <div class="dropdown-panel" id="userMenuDropdown" style="position: fixed; top: ${rect.bottom + 5}px; right: 20px;">
        <div class="panel-header">
          <h3>👤 Menu Utente</h3>
        </div>
        <div class="dropdown__body">
          <button class="dropdown-item" id="viewProfile">
            <span class="icon icon-sm icon-user"></span>
            Profilo
          </button>
          <button class="dropdown-item" id="settings">
            <span class="icon icon-sm icon-settings"></span>
            Impostazioni
          </button>
          <button class="dropdown-item" id="logout">
            <span class="icon icon-sm icon-logout"></span>
            Logout
          </button>
        </div>
      </div>
    `;
    
    // Remove existing dropdown
    const existingDropdown = document.getElementById('userMenuDropdown');
    if (existingDropdown) {
      existingDropdown.remove();
    }
    
    document.body.insertAdjacentHTML('beforeend', dropdownHTML);
    
    // Setup dropdown handlers
    document.getElementById('logout').addEventListener('click', async () => {
      await this.auth.logout();
      this.showToast('Logout effettuato', 'info');
      document.getElementById('userMenuDropdown').remove();
    });
    
    // Close dropdown when clicking outside
    setTimeout(() => {
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#userMenuBtn') && !e.target.closest('#userMenuDropdown')) {
          const dropdown = document.getElementById('userMenuDropdown');
          if (dropdown) dropdown.remove();
        }
      });
    }, 100);
  }

  // Setup real-time data listeners
  setupRealtimeListeners() {
    // Listen for clients changes
    this.firestore.subscribeToCollection('clients', (clients) => {
      console.log('📊 Clients updated:', clients);
      this.updateClientsUI(clients);
    });
    
    // Listen for projects changes
    this.firestore.subscribeToCollection('projects', (projects) => {
      console.log('📋 Projects updated:', projects);
      this.updateProjectsUI(projects);
    });
  }

  // Update clients UI with real-time data
  updateClientsUI(clients) {
    const container = document.getElementById('clientsContainer');
    if (container) {
      // Update clients count
      const countElements = document.querySelectorAll('.clients-count');
      countElements.forEach(el => {
        el.textContent = clients.length;
      });
      
      // Re-render clients if needed
      if (window.renderClients) {
        window.renderClients(clients);
      }
    }
  }

  // Update projects UI with real-time data
  updateProjectsUI(projects) {
    // Update projects count
    const countElements = document.querySelectorAll('.projects-count');
    countElements.forEach(el => {
      el.textContent = projects.length;
    });
  }

  // Setup file upload handlers
  setupFileUploadHandlers() {
    // Add file upload functionality to forms
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
      input.addEventListener('change', (e) => {
        this.handleFileUpload(e.target);
      });
    });
  }

  // Handle file upload
  async handleFileUpload(input) {
    const file = input.files[0];
    if (!file) return;
    
    // Validate file
    if (!this.storage.validateFileType(file)) {
      this.showToast('Tipo di file non supportato', 'error');
      return;
    }
    
    if (!this.storage.validateFileSize(file)) {
      this.showToast('File troppo grande', 'error');
      return;
    }
    
    // Show loading
    const button = input.closest('.form-group').querySelector('.btn');
    if (button) {
      button.classList.add('btn--loading');
      button.textContent = 'Caricamento...';
    }
    
    try {
      // Upload file
      const result = await this.storage.uploadDocument(file);
      
      if (result.success) {
        this.showToast('File caricato con successo!', 'success');
        
        // Store file URL in hidden input if exists
        const hiddenInput = input.parentNode.querySelector('input[type="hidden"]');
        if (hiddenInput) {
          hiddenInput.value = result.downloadURL;
        }
      } else {
        this.showToast(`Errore caricamento: ${result.error}`, 'error');
      }
    } catch (error) {
      this.showToast(`Errore caricamento: ${error.message}`, 'error');
    } finally {
      // Remove loading
      if (button) {
        button.classList.remove('btn--loading');
        button.textContent = 'Carica File';
      }
    }
  }

  // Show toast notification
  showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${this.getToastIcon(type)}</span>
      <span class="toast__message">${message}</span>
    `;
    
    // Add to page
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('toast--show'), 100);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
      toast.classList.remove('toast--show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Get toast icon based on type
  getToastIcon(type) {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };
    return icons[type] || icons.info;
  }

  // Public API methods
  async createClient(clientData) {
    return await this.firestore.createClient(clientData);
  }

  async getClients() {
    return await this.firestore.getClients();
  }

  async updateClient(clientId, clientData) {
    return await this.firestore.updateClient(clientId, clientData);
  }

  async deleteClient(clientId) {
    return await this.firestore.deleteClient(clientId);
  }

  async uploadClientDocument(clientId, file) {
    return await this.storage.uploadClientDocument(clientId, file);
  }
}

// Create global instance
window.FirebaseIntegration = new FirebaseIntegration();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.FirebaseIntegration.init();
});

// Export for module usage
export default window.FirebaseIntegration;
