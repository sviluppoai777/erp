import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc,
  query,
  orderBy,
  where,
  limit,
  startAfter,
  DocumentSnapshot,
  Timestamp
} from 'firebase/firestore'
import { db } from '../../firebase/config'
import type { Project, CreateProjectForm, ProjectFilters } from '../types'

export class ProjectService {
  private static readonly COLLECTION = 'projects'

  // Ottieni tutti i progetti
  static async getProjects(filters?: ProjectFilters): Promise<Project[]> {
    try {
      let q = query(collection(db, this.COLLECTION), orderBy('createdAt', 'desc'))

      if (filters?.status) {
        q = query(q, where('status', '==', filters.status))
      }

      if (filters?.priority) {
        q = query(q, where('priority', '==', filters.priority))
      }

      if (filters?.clientId) {
        q = query(q, where('clientId', '==', filters.clientId))
      }

      if (filters?.projectManager) {
        q = query(q, where('projectManager', '==', filters.projectManager))
      }

      if (filters?.category) {
        q = query(q, where('category', '==', filters.category))
      }

      const snapshot = await getDocs(q)
      const projects: Project[] = []

      snapshot.forEach((doc) => {
        projects.push({
          id: doc.id,
          ...doc.data()
        } as Project)
      })

      // Filtro di ricerca lato client se necessario
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase()
        return projects.filter(project => 
          project.name.toLowerCase().includes(searchTerm) ||
          project.description.toLowerCase().includes(searchTerm) ||
          project.category.toLowerCase().includes(searchTerm)
        )
      }

      return projects
    } catch (error) {
      console.error('Errore durante il caricamento dei progetti:', error)
      throw error
    }
  }

  // Ottieni un progetto per ID
  static async getProjectById(id: string): Promise<Project | null> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        } as Project
      }

      return null
    } catch (error) {
      console.error('Errore durante il caricamento del progetto:', error)
      throw error
    }
  }

  // Crea un nuovo progetto
  static async createProject(projectData: CreateProjectForm): Promise<Project> {
    try {
      const { startDate, endDate, deadline, ...restData } = projectData
      
      const newProject = {
        ...restData,
        startDate: startDate ? Timestamp.fromDate(new Date(startDate)) : undefined,
        endDate: endDate ? Timestamp.fromDate(new Date(endDate)) : undefined,
        deadline: deadline ? Timestamp.fromDate(new Date(deadline)) : undefined,
        status: 'planning' as const,
        spent: 0,
        documents: [],
        deliverables: [],
        notes: '',
        requirements: '',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }

      const docRef = await addDoc(collection(db, this.COLLECTION), newProject)
      
      return {
        id: docRef.id,
        ...newProject
      } as Project
    } catch (error) {
      console.error('Errore durante la creazione del progetto:', error)
      throw error
    }
  }

  // Aggiorna un progetto
  static async updateProject(id: string, projectData: Partial<CreateProjectForm>): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      await updateDoc(docRef, {
        ...projectData,
        updatedAt: new Date()
      })
    } catch (error) {
      console.error('Errore durante l\'aggiornamento del progetto:', error)
      throw error
    }
  }

  // Elimina un progetto
  static async deleteProject(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      await deleteDoc(docRef)
    } catch (error) {
      console.error('Errore durante l\'eliminazione del progetto:', error)
      throw error
    }
  }

  // Ottieni progetti per cliente
  static async getProjectsByClient(clientId: string): Promise<Project[]> {
    try {
      const q = query(
        collection(db, this.COLLECTION),
        where('clientId', '==', clientId),
        orderBy('createdAt', 'desc')
      )

      const snapshot = await getDocs(q)
      const projects: Project[] = []

      snapshot.forEach((doc) => {
        projects.push({
          id: doc.id,
          ...doc.data()
        } as Project)
      })

      return projects
    } catch (error) {
      console.error('Errore durante il caricamento dei progetti del cliente:', error)
      throw error
    }
  }

  // Ottieni progetti per project manager
  static async getProjectsByManager(managerId: string): Promise<Project[]> {
    try {
      const q = query(
        collection(db, this.COLLECTION),
        where('projectManager', '==', managerId),
        orderBy('createdAt', 'desc')
      )

      const snapshot = await getDocs(q)
      const projects: Project[] = []

      snapshot.forEach((doc) => {
        projects.push({
          id: doc.id,
          ...doc.data()
        } as Project)
      })

      return projects
    } catch (error) {
      console.error('Errore durante il caricamento dei progetti del manager:', error)
      throw error
    }
  }

  // Ottieni progetti con paginazione
  static async getProjectsPaginated(
    pageSize: number = 10,
    lastDoc?: DocumentSnapshot
  ): Promise<{ projects: Project[], lastDoc: DocumentSnapshot | null }> {
    try {
      let q = query(
        collection(db, this.COLLECTION),
        orderBy('createdAt', 'desc'),
        limit(pageSize)
      )

      if (lastDoc) {
        q = query(q, startAfter(lastDoc))
      }

      const snapshot = await getDocs(q)
      const projects: Project[] = []

      snapshot.forEach((doc) => {
        projects.push({
          id: doc.id,
          ...doc.data()
        } as Project)
      })

      const newLastDoc = snapshot.docs[snapshot.docs.length - 1] || null

      return { projects, lastDoc: newLastDoc }
    } catch (error) {
      console.error('Errore durante il caricamento paginato dei progetti:', error)
      throw error
    }
  }

  // Ottieni statistiche progetti
  static async getProjectStats(): Promise<{
    total: number
    planning: number
    active: number
    onHold: number
    completed: number
    cancelled: number
    totalBudget: number
    totalSpent: number
  }> {
    try {
      const snapshot = await getDocs(collection(db, this.COLLECTION))
      let total = 0
      let planning = 0
      let active = 0
      let onHold = 0
      let completed = 0
      let cancelled = 0
      let totalBudget = 0
      let totalSpent = 0

      snapshot.forEach((doc) => {
        const project = doc.data() as Project
        total++
        
        switch (project.status) {
          case 'planning':
            planning++
            break
          case 'active':
            active++
            break
          case 'on-hold':
            onHold++
            break
          case 'completed':
            completed++
            break
          case 'cancelled':
            cancelled++
            break
        }
        
        totalBudget += project.budget || 0
        totalSpent += project.spent || 0
      })

      return {
        total,
        planning,
        active,
        onHold,
        completed,
        cancelled,
        totalBudget,
        totalSpent
      }
    } catch (error) {
      console.error('Errore durante il caricamento delle statistiche progetti:', error)
      throw error
    }
  }

  // Calcola il progresso del progetto
  static calculateProgress(_project: Project): number {
    // Per ora calcoliamo un progresso basato sui task completati
    // In futuro si può integrare con il servizio dei task
    return Math.floor(Math.random() * 100) // Placeholder
  }

  // Ottieni progetti in scadenza
  static async getProjectsDueSoon(days: number = 7): Promise<Project[]> {
    try {
      const projects = await this.getProjects()
      const now = new Date()
      const dueDate = new Date(now.getTime() + (days * 24 * 60 * 60 * 1000))

      return projects.filter(project => {
        if (!project.deadline) return false
        
        const deadline = new Date(project.deadline.seconds * 1000)
        return deadline <= dueDate && deadline >= now && project.status === 'active'
      })
    } catch (error) {
      console.error('Errore durante il caricamento dei progetti in scadenza:', error)
      throw error
    }
  }
}
