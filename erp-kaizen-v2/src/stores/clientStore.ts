import { create } from 'zustand'
import type { Client, CreateClientForm, ClientFilters } from '../types'
import { ClientService } from '@services/clientService'

interface ClientState {
  clients: Client[]
  selectedClient: Client | null
  loading: boolean
  error: string | null
  filters: ClientFilters
  stats: {
    total: number
    active: number
    inactive: number
    prospects: number
    totalRevenue: number
  }
  
  // Actions
  setClients: (clients: Client[]) => void
  setSelectedClient: (client: Client | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setFilters: (filters: ClientFilters) => void
  setStats: (stats: any) => void
  
  // Async actions
  loadClients: (filters?: ClientFilters) => Promise<void>
  loadClient: (id: string) => Promise<void>
  createClient: (clientData: CreateClientForm) => Promise<void>
  updateClient: (id: string, clientData: Partial<CreateClientForm>) => Promise<void>
  deleteClient: (id: string) => Promise<void>
  loadStats: () => Promise<void>
  searchClients: (searchTerm: string) => Promise<void>
}

export const useClientStore = create<ClientState>((set, get) => ({
  clients: [],
  selectedClient: null,
  loading: false,
  error: null,
  filters: {},
  stats: {
    total: 0,
    active: 0,
    inactive: 0,
    prospects: 0,
    totalRevenue: 0
  },

  // Sync actions
  setClients: (clients) => set({ clients }),
  setSelectedClient: (client) => set({ selectedClient: client }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set({ filters }),
  setStats: (stats) => set({ stats }),

  // Async actions
  loadClients: async (filters) => {
    set({ loading: true, error: null })
    try {
      const clients = await ClientService.getClients(filters || get().filters)
      set({ clients, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadClient: async (id) => {
    set({ loading: true, error: null })
    try {
      const client = await ClientService.getClientById(id)
      set({ selectedClient: client, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  createClient: async (clientData) => {
    set({ loading: true, error: null })
    try {
      const newClient = await ClientService.createClient(clientData)
      set(state => ({
        clients: [newClient, ...state.clients],
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  updateClient: async (id, clientData) => {
    set({ loading: true, error: null })
    try {
      await ClientService.updateClient(id, clientData)
      set(state => ({
        clients: state.clients.map(client =>
          client.id === id ? { ...client, ...clientData } : client
        ),
        selectedClient: state.selectedClient?.id === id 
          ? { ...state.selectedClient, ...clientData }
          : state.selectedClient,
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  deleteClient: async (id) => {
    set({ loading: true, error: null })
    try {
      await ClientService.deleteClient(id)
      set(state => ({
        clients: state.clients.filter(client => client.id !== id),
        selectedClient: state.selectedClient?.id === id ? null : state.selectedClient,
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadStats: async () => {
    try {
      const stats = await ClientService.getClientStats()
      set({ stats })
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  searchClients: async (searchTerm) => {
    set({ loading: true, error: null })
    try {
      const clients = await ClientService.searchClients(searchTerm)
      set({ clients, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  }
}))
