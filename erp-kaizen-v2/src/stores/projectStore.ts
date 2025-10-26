import { create } from 'zustand'
import type { Project, CreateProjectForm, ProjectFilters } from '../types'
import { ProjectService } from '@services/projectService'

interface ProjectState {
  projects: Project[]
  selectedProject: Project | null
  loading: boolean
  error: string | null
  filters: ProjectFilters
  stats: {
    total: number
    planning: number
    active: number
    onHold: number
    completed: number
    cancelled: number
    totalBudget: number
    totalSpent: number
  }
  
  // Actions
  setProjects: (projects: Project[]) => void
  setSelectedProject: (project: Project | null) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setFilters: (filters: ProjectFilters) => void
  setStats: (stats: any) => void
  
  // Async actions
  loadProjects: (filters?: ProjectFilters) => Promise<void>
  loadProject: (id: string) => Promise<void>
  createProject: (projectData: CreateProjectForm) => Promise<void>
  updateProject: (id: string, projectData: Partial<CreateProjectForm>) => Promise<void>
  deleteProject: (id: string) => Promise<void>
  loadStats: () => Promise<void>
  loadProjectsByClient: (clientId: string) => Promise<void>
  loadProjectsByManager: (managerId: string) => Promise<void>
  loadProjectsDueSoon: (days?: number) => Promise<Project[]>
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  selectedProject: null,
  loading: false,
  error: null,
  filters: {},
  stats: {
    total: 0,
    planning: 0,
    active: 0,
    onHold: 0,
    completed: 0,
    cancelled: 0,
    totalBudget: 0,
    totalSpent: 0
  },

  // Sync actions
  setProjects: (projects) => set({ projects }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set({ filters }),
  setStats: (stats) => set({ stats }),

  // Async actions
  loadProjects: async (filters) => {
    set({ loading: true, error: null })
    try {
      const projects = await ProjectService.getProjects(filters || get().filters)
      set({ projects, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadProject: async (id) => {
    set({ loading: true, error: null })
    try {
      const project = await ProjectService.getProjectById(id)
      set({ selectedProject: project, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  createProject: async (projectData) => {
    set({ loading: true, error: null })
    try {
      const newProject = await ProjectService.createProject(projectData)
      set(state => ({
        projects: [newProject, ...state.projects],
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  updateProject: async (id, projectData) => {
    set({ loading: true, error: null })
    try {
      await ProjectService.updateProject(id, projectData)
      set(state => ({
        projects: state.projects.map(project => {
          if (project.id === id) {
            const { startDate, endDate, deadline, ...restData } = projectData
            return {
              ...project,
              ...restData,
              updatedAt: new Date() as any
            }
          }
          return project
        }),
        selectedProject: state.selectedProject?.id === id 
          ? (() => {
              const { startDate, endDate, deadline, ...restData } = projectData
              return {
                ...state.selectedProject,
                ...restData,
                updatedAt: new Date() as any
              }
            })()
          : state.selectedProject,
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  deleteProject: async (id) => {
    set({ loading: true, error: null })
    try {
      await ProjectService.deleteProject(id)
      set(state => ({
        projects: state.projects.filter(project => project.id !== id),
        selectedProject: state.selectedProject?.id === id ? null : state.selectedProject,
        loading: false
      }))
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadStats: async () => {
    try {
      const stats = await ProjectService.getProjectStats()
      set({ stats })
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  loadProjectsByClient: async (clientId) => {
    set({ loading: true, error: null })
    try {
      const projects = await ProjectService.getProjectsByClient(clientId)
      set({ projects, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadProjectsByManager: async (managerId) => {
    set({ loading: true, error: null })
    try {
      const projects = await ProjectService.getProjectsByManager(managerId)
      set({ projects, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },

  loadProjectsDueSoon: async (days = 7) => {
    try {
      const projects = await ProjectService.getProjectsDueSoon(days)
      return projects
    } catch (error: any) {
      set({ error: error.message })
      return []
    }
  }
}))
