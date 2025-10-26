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
import type { Client, CreateClientForm, ClientFilters } from '../types'

export class ClientService {
  private static readonly COLLECTION = 'clients'

  // Ottieni tutti i clienti
  static async getClients(filters?: ClientFilters): Promise<Client[]> {
    try {
      let q = query(collection(db, this.COLLECTION), orderBy('createdAt', 'desc'))

      if (filters?.status) {
        q = query(q, where('status', '==', filters.status))
      }

      if (filters?.priority) {
        q = query(q, where('priority', '==', filters.priority))
      }

      if (filters?.assignedTo) {
        q = query(q, where('assignedTo', '==', filters.assignedTo))
      }

      if (filters?.sector) {
        q = query(q, where('sector', '==', filters.sector))
      }

      const snapshot = await getDocs(q)
      const clients: Client[] = []

      snapshot.forEach((doc) => {
        clients.push({
          id: doc.id,
          ...doc.data()
        } as Client)
      })

      // Filtro di ricerca lato client se necessario
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase()
        return clients.filter(client => 
          client.name.toLowerCase().includes(searchTerm) ||
          client.company.toLowerCase().includes(searchTerm) ||
          client.email.toLowerCase().includes(searchTerm)
        )
      }

      return clients
    } catch (error) {
      console.error('Errore durante il caricamento dei clienti:', error)
      throw error
    }
  }

  // Ottieni un cliente per ID
  static async getClientById(id: string): Promise<Client | null> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        } as Client
      }

      return null
    } catch (error) {
      console.error('Errore durante il caricamento del cliente:', error)
      throw error
    }
  }

  // Crea un nuovo cliente
  static async createClient(clientData: CreateClientForm): Promise<Client> {
    try {
      const newClient = {
        ...clientData,
        status: 'active' as const,
        documents: [],
        totalProjects: 0,
        totalRevenue: 0,
        
        // New required fields
        ragioneSociale: clientData.company,
        nomeCommerciale: clientData.company,
        partitaIva: clientData.vatNumber || '',
        codiceFiscale: clientData.fiscalCode || '',
        settore: clientData.sector,
        tags: [],
        
        contattoPrincipale: {
          nome: clientData.name,
          ruolo: 'Contatto Principale',
          email: clientData.email,
          telefono: clientData.phone,
          isPrimary: true
        },
        
        indirizzo: clientData.address,
        clienteDal: Timestamp.now(),
        clienteId: '#CL' + Date.now().toString().slice(-6),
        stato: 'attivo' as const,
        soddisfazione: 0,
        
        stats: {
          progettiTotali: 0,
          progettiAttivi: 0,
          progettiCompletati: 0,
          progettiInPausa: 0,
          valoreTotale: 0,
          fatturatoTotale: 0,
          percentualeFatturato: 0,
          margineMedio: 0,
          fattureTotali: 0,
          fattureScadute: 0,
          comunicazioniTotali: 0,
          filesTotali: 0
        },
        
        isActive: true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        createdBy: 'current-user',
        lastModifiedBy: 'current-user'
      }

      const docRef = await addDoc(collection(db, this.COLLECTION), newClient)
      
      return {
        id: docRef.id,
        ...newClient
      } as Client
    } catch (error) {
      console.error('Errore durante la creazione del cliente:', error)
      throw error
    }
  }

  // Aggiorna un cliente
  static async updateClient(id: string, clientData: Partial<CreateClientForm>): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      await updateDoc(docRef, {
        ...clientData,
        updatedAt: new Date()
      })
    } catch (error) {
      console.error('Errore durante l\'aggiornamento del cliente:', error)
      throw error
    }
  }

  // Elimina un cliente
  static async deleteClient(id: string): Promise<void> {
    try {
      const docRef = doc(db, this.COLLECTION, id)
      await deleteDoc(docRef)
    } catch (error) {
      console.error('Errore durante l\'eliminazione del cliente:', error)
      throw error
    }
  }

  // Ottieni clienti con paginazione
  static async getClientsPaginated(
    pageSize: number = 10,
    lastDoc?: DocumentSnapshot
  ): Promise<{ clients: Client[], lastDoc: DocumentSnapshot | null }> {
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
      const clients: Client[] = []

      snapshot.forEach((doc) => {
        clients.push({
          id: doc.id,
          ...doc.data()
        } as Client)
      })

      const newLastDoc = snapshot.docs[snapshot.docs.length - 1] || null

      return { clients, lastDoc: newLastDoc }
    } catch (error) {
      console.error('Errore durante il caricamento paginato dei clienti:', error)
      throw error
    }
  }

  // Ottieni statistiche clienti
  static async getClientStats(): Promise<{
    total: number
    active: number
    inactive: number
    prospects: number
    totalRevenue: number
  }> {
    try {
      const snapshot = await getDocs(collection(db, this.COLLECTION))
      let total = 0
      let active = 0
      let inactive = 0
      let prospects = 0
      let totalRevenue = 0

      snapshot.forEach((doc) => {
        const client = doc.data() as Client
        total++
        
        switch (client.status) {
          case 'active':
            active++
            break
          case 'inactive':
            inactive++
            break
          case 'prospect':
            prospects++
            break
        }
        
        totalRevenue += client.totalRevenue || 0
      })

      return {
        total,
        active,
        inactive,
        prospects,
        totalRevenue
      }
    } catch (error) {
      console.error('Errore durante il caricamento delle statistiche clienti:', error)
      throw error
    }
  }

  // Cerca clienti
  static async searchClients(searchTerm: string): Promise<Client[]> {
    try {
      const clients = await this.getClients()
      const term = searchTerm.toLowerCase()
      
      return clients.filter(client =>
        client.name.toLowerCase().includes(term) ||
        client.company.toLowerCase().includes(term) ||
        client.email.toLowerCase().includes(term) ||
        client.sector.toLowerCase().includes(term)
      )
    } catch (error) {
      console.error('Errore durante la ricerca clienti:', error)
      throw error
    }
  }
}
