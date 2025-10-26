// Firebase Authentication Module
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from './firebase-config.js';

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.authListeners = [];
    this.init();
  }

  init() {
    // Listen for auth state changes
    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
      this.notifyListeners(user);
      
      if (user) {
        console.log('✅ User logged in:', user.email);
        this.updateUIForLoggedInUser(user);
      } else {
        console.log('❌ User logged out');
        this.updateUIForLoggedOutUser();
      }
    });
  }

  // Login with email and password
  async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log('✅ Login successful:', userCredential.user.email);
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('❌ Login error:', error.message);
      return { success: false, error: error.message };
    }
  }

  // Register new user
  async register(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update user profile
      await updateProfile(userCredential.user, {
        displayName: displayName
      });
      
      console.log('✅ Registration successful:', userCredential.user.email);
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('❌ Registration error:', error.message);
      return { success: false, error: error.message };
    }
  }

  // Logout
  async logout() {
    try {
      await signOut(auth);
      console.log('✅ Logout successful');
      return { success: true };
    } catch (error) {
      console.error('❌ Logout error:', error.message);
      return { success: false, error: error.message };
    }
  }

  // Reset password
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      console.log('✅ Password reset email sent');
      return { success: true };
    } catch (error) {
      console.error('❌ Password reset error:', error.message);
      return { success: false, error: error.message };
    }
  }

  // Get current user
  getCurrentUser() {
    return this.currentUser;
  }

  // Check if user is logged in
  isLoggedIn() {
    return this.currentUser !== null;
  }

  // Add auth state listener
  addAuthListener(callback) {
    this.authListeners.push(callback);
  }

  // Notify all listeners
  notifyListeners(user) {
    this.authListeners.forEach(callback => callback(user));
  }

  // Update UI for logged in user
  updateUIForLoggedInUser(user) {
    // Update user menu
    const userMenu = document.getElementById('userMenuBtn');
    if (userMenu) {
      const userName = userMenu.querySelector('.user-name');
      const avatar = userMenu.querySelector('.avatar');
      
      if (userName) {
        userName.textContent = user.displayName || user.email.split('@')[0];
      }
      
      if (avatar) {
        avatar.textContent = (user.displayName || user.email).charAt(0).toUpperCase();
      }
    }

    // Show authenticated content
    document.body.classList.add('user-authenticated');
    
    // Hide login forms if any
    const loginForms = document.querySelectorAll('.login-form');
    loginForms.forEach(form => form.style.display = 'none');
  }

  // Update UI for logged out user
  updateUIForLoggedOutUser() {
    // Hide authenticated content
    document.body.classList.remove('user-authenticated');
    
    // Show login forms if any
    const loginForms = document.querySelectorAll('.login-form');
    loginForms.forEach(form => form.style.display = 'block');
  }
}

// Create global instance
window.AuthManager = new AuthManager();

// Export for module usage
export default window.AuthManager;
