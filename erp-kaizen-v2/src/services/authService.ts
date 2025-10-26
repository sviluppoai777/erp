import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'
import type { User as AppUser } from '../types'
import type { User } from 'firebase/auth'

export class AuthService {
  // Login con email e password
  static async login(email: string, password: string): Promise<AppUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const user = userCredential.user
      
      // Ottieni i dati dell'utente da Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      
      if (userDoc.exists()) {
        return userDoc.data() as AppUser
      } else {
        throw new Error('Profilo utente non trovato')
      }
    } catch (error) {
      console.error('Errore durante il login:', error)
      throw error
    }
  }

  // Registrazione nuovo utente
  static async register(
    email: string, 
    password: string, 
    userData: {
      firstName: string
      lastName: string
      displayName: string
      role: 'admin' | 'manager' | 'developer' | 'designer'
      department: string
      position: string
    }
  ): Promise<AppUser> {
    try {
      // Crea l'utente in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      // Aggiorna il profilo con displayName
      await updateProfile(user, {
        displayName: userData.displayName
      })

      // Crea il documento utente in Firestore
      const appUser: AppUser = {
        id: user.uid,
        email: user.email!,
        firstName: userData.firstName,
        lastName: userData.lastName,
        displayName: userData.displayName,
        role: userData.role,
        permissions: this.getDefaultPermissions(userData.role),
        department: userData.department,
        position: userData.position,
        hourlyRate: 0,
        skills: [],
        isActive: true,
        createdAt: new Date() as any,
        lastLogin: new Date() as any,
        preferences: {
          timezone: 'Europe/Rome',
          language: 'it',
          theme: 'light',
          notifications: {
            email: true,
            push: true,
            sms: false
          }
        }
      }

      await setDoc(doc(db, 'users', user.uid), appUser)
      
      return appUser
    } catch (error) {
      console.error('Errore durante la registrazione:', error)
      throw error
    }
  }

  // Logout
  static async logout(): Promise<void> {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Errore durante il logout:', error)
      throw error
    }
  }

  // Reset password
  static async resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email)
    } catch (error) {
      console.error('Errore durante il reset password:', error)
      throw error
    }
  }

  // Listener per cambiamenti di autenticazione
  static onAuthStateChanged(callback: (user: AppUser | null) => void): () => void {
    return onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid))
          if (userDoc.exists()) {
            callback(userDoc.data() as AppUser)
          } else {
            callback(null)
          }
        } catch (error) {
          console.error('Errore durante il caricamento del profilo utente:', error)
          callback(null)
        }
      } else {
        callback(null)
      }
    })
  }

  // Ottieni permessi di default basati sul ruolo
  private static getDefaultPermissions(role: string): string[] {
    const permissions = {
      admin: [
        'users:read', 'users:write', 'users:delete',
        'clients:read', 'clients:write', 'clients:delete',
        'projects:read', 'projects:write', 'projects:delete',
        'tasks:read', 'tasks:write', 'tasks:delete',
        'invoices:read', 'invoices:write', 'invoices:delete',
        'reports:read', 'reports:write',
        'settings:read', 'settings:write'
      ],
      manager: [
        'users:read',
        'clients:read', 'clients:write',
        'projects:read', 'projects:write',
        'tasks:read', 'tasks:write',
        'invoices:read', 'invoices:write',
        'reports:read'
      ],
      developer: [
        'clients:read',
        'projects:read',
        'tasks:read', 'tasks:write',
        'reports:read'
      ],
      designer: [
        'clients:read',
        'projects:read',
        'tasks:read', 'tasks:write',
        'reports:read'
      ]
    }

    return permissions[role as keyof typeof permissions] || []
  }

  // Verifica se l'utente ha un permesso specifico
  static hasPermission(user: AppUser, permission: string): boolean {
    return user.permissions.includes(permission)
  }

  // Verifica se l'utente è admin
  static isAdmin(user: AppUser): boolean {
    return user.role === 'admin'
  }

  // Verifica se l'utente è manager o admin
  static isManager(user: AppUser): boolean {
    return user.role === 'manager' || user.role === 'admin'
  }
}
