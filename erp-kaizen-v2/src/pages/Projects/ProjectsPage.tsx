import React, { useState, useEffect } from 'react'
import { useProjectStore } from '@stores/projectStore'
import { useClientStore } from '@stores/clientStore'
import type { Project } from '../../types'

export const ProjectsPage: React.FC = () => {
  const { projects, loadProjects, loading } = useProjectStore()
  const { clients, loadClients } = useClientStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClient, setSelectedClient] = useState('all')
  const [selectedPM, setSelectedPM] = useState('all')
  const [selectedBudget, setSelectedBudget] = useState('all')
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'on-hold' | 'completed'>('all')
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)

  useEffect(() => {
    loadProjects()
    loadClients()
  }, [loadProjects, loadClients])

  // Filter projects based on tab
  const filteredProjects = projects.filter(project => {
    if (activeTab === 'active') return project.status === 'active'
    if (activeTab === 'on-hold') return project.status === 'on-hold'
    if (activeTab === 'completed') return project.status === 'completed'
    return true
  })

  // Apply search and filters
  const displayedProjects = filteredProjects
    .filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesClient = selectedClient === 'all' || project.clientId === selectedClient
      const matchesPM = selectedPM === 'all' || project.projectManager === selectedPM
      const matchesBudget = selectedBudget === 'all' || 
        (selectedBudget === 'low' && project.budget < 10000) ||
        (selectedBudget === 'medium' && project.budget >= 10000 && project.budget < 50000) ||
        (selectedBudget === 'high' && project.budget >= 50000)
      return matchesSearch && matchesClient && matchesPM && matchesBudget
    })

  const allCount = projects.length
  const activeCount = projects.filter(p => p.status === 'active').length
  const onHoldCount = projects.filter(p => p.status === 'on-hold').length
  const completedCount = projects.filter(p => p.status === 'completed').length

  const getClient = (clientId: string) => {
    return clients.find(c => c.id === clientId)
  }

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header__left">
          <div className="page-header__icon">📊</div>
          <div>
            <h1 className="page-header__title">Tutti i Progetti</h1>
            <p className="page-header__subtitle">Gestisci e monitora tutti i progetti attivi</p>
          </div>
        </div>
        <div className="page-header__right">
          <button className="icon-btn">⊞</button>
          <button className="icon-btn">☰</button>
          <button 
            className="btn btn--primary"
            onClick={() => setShowNewProjectModal(true)}
          >
            + Nuovo Progetto
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="filter-group">
          <label className="filter-label">RICERCA</label>
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Cerca progetti..."
              className="filter-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="filter-group">
          <label className="filter-label">CLIENTE</label>
          <select
            className="filter-select"
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
          >
            <option value="all">Tutti i clienti</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>{client.company}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">PROJECT MANAGER</label>
          <select
            className="filter-select"
            value={selectedPM}
            onChange={(e) => setSelectedPM(e.target.value)}
          >
            <option value="all">Tutti i PM</option>
            {/* TODO: Load users from store */}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">BUDGET</label>
          <select
            className="filter-select"
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(e.target.value)}
          >
            <option value="all">Tutti</option>
            <option value="low">{'< €10k'}</option>
            <option value="medium">€10k - €50k</option>
            <option value="high">{'> €50k'}</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'all' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          Tutti
          <span className="tab__badge">{allCount}</span>
        </button>
        <button
          className={`tab ${activeTab === 'active' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('active')}
        >
          In Corso
          <span className="tab__badge">{activeCount}</span>
        </button>
        <button
          className={`tab ${activeTab === 'on-hold' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('on-hold')}
        >
          In Pausa
          <span className="tab__badge">{onHoldCount}</span>
        </button>
        <button
          className={`tab ${activeTab === 'completed' ? 'tab--active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completati
          <span className="tab__badge">{completedCount}</span>
        </button>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Caricamento progetti...</p>
        </div>
      ) : displayedProjects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">📊</div>
          <h3 className="empty-state__title">Nessun progetto trovato</h3>
          <p className="empty-state__subtitle">
            {searchQuery ? 'Prova a modificare i filtri di ricerca' : 'Inizia aggiungendo il tuo primo progetto'}
          </p>
          {!searchQuery && (
            <button 
              className="btn btn--primary"
              onClick={() => setShowNewProjectModal(true)}
            >
              + Nuovo Progetto
            </button>
          )}
        </div>
      ) : (
        <div className="projects-grid">
          {displayedProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project}
              client={getClient(project.clientId)}
            />
          ))}
        </div>
      )}

      {/* New Project Modal */}
      {showNewProjectModal && (
        <NewProjectModal onClose={() => setShowNewProjectModal(false)} />
      )}
    </>
  )
}

// Project Card Component
interface ProjectCardProps {
  project: Project
  client?: any
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, client }) => {
  const getStatusBadge = (status: string) => {
    const badges = {
      'active': 'In Corso',
      'on-hold': 'In Pausa',
      'completed': 'Completato',
      'planning': 'Pianificazione',
      'cancelled': 'Cancellato'
    }
    return badges[status as keyof typeof badges] || status
  }

  const getStatusClass = (status: string) => {
    const classes = {
      'active': 'badge--success',
      'on-hold': 'badge--warning',
      'completed': 'badge--info',
      'planning': 'badge--secondary',
      'cancelled': 'badge--danger'
    }
    return classes[status as keyof typeof classes] || 'badge--secondary'
  }

  const calculateProgress = () => {
    if (project.budget === 0) return 0
    return Math.round((project.spent / project.budget) * 100)
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return ''
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  return (
    <div className="project-card">
      <div className="project-card__header">
        <div className="project-card__avatar">
          📊
        </div>
        <div className="project-card__actions">
          <button className="icon-btn icon-btn--sm">⋮</button>
        </div>
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__client">👥 Cliente: {client?.company || 'N/A'}</p>
        <p className="project-card__pm">👤 PM: sara</p>
        <p className="project-card__budget">💰 €{project.budget.toLocaleString()}</p>
        <p className="project-card__dates">
          📅 {formatDate(project.startDate)} - {formatDate(project.endDate)}
        </p>
        <span className={`badge ${getStatusClass(project.status)}`}>
          ⓘ {getStatusBadge(project.status)}
        </span>
      </div>
      <div className="project-card__footer">
        <div className="project-card__progress">
          <div className="project-card__progress-header">
            <span className="project-card__progress-label">Progress</span>
            <span className="project-card__progress-value">{calculateProgress()}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-bar__fill progress-bar__fill--success"
              style={{ width: `${calculateProgress()}%` }}
            />
          </div>
        </div>
        <div className="project-card__avatar-group">
          <div className="avatar avatar--sm">S</div>
        </div>
      </div>
    </div>
  )
}

// New Project Modal Component
interface NewProjectModalProps {
  onClose: () => void
}

const NewProjectModal: React.FC<NewProjectModalProps> = ({ onClose }) => {
  const { createProject } = useProjectStore()
  const { clients } = useClientStore()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    clientId: '',
    projectManager: '',
    budget: '',
    status: 'active',
    startDate: '',
    endDate: '',
    category: '',
    priority: 'medium',
    hourlyRate: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      await createProject({
        ...formData,
        budget: parseFloat(formData.budget),
        hourlyRate: parseFloat(formData.hourlyRate),
        spent: 0,
        team: [],
        complexity: 'medium',
        tags: [],
        progress: 0,
        totalHours: 0,
        completedTasks: 0,
        totalTasks: 0
      } as any)
      
      onClose()
    } catch (error) {
      console.error('Error creating project:', error)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title-wrapper">
            <span className="modal__icon">📊</span>
            <h2 className="modal__title">Nuovo Progetto</h2>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal__body">
            <div className="form-group">
              <label className="form-label">Nome Progetto *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Es: E-commerce Moda XYZ"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descrizione</label>
              <textarea
                className="form-textarea"
                placeholder="Descrivi il progetto..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Cliente *</label>
                <select
                  className="form-select"
                  value={formData.clientId}
                  onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                  required
                >
                  <option value="">Seleziona cliente</option>
                  {clients.map(client => (
                    <option key={client.id} value={client.id}>{client.company}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Project Manager *</label>
                <select
                  className="form-select"
                  value={formData.projectManager}
                  onChange={(e) => setFormData({ ...formData, projectManager: e.target.value })}
                  required
                >
                  <option value="">Seleziona PM</option>
                  <option value="pm1">Sara</option>
                  <option value="pm2">Marco</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Budget (€)</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="45000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stato</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="planning">Pianificazione</option>
                  <option value="active">In Corso</option>
                  <option value="on-hold">In Pausa</option>
                  <option value="completed">Completato</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Data Inizio</label>
                <input
                  type="date"
                  className="form-input"
                  placeholder="gg/mm/aaaa"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Data Fine Prevista</label>
                <input
                  type="date"
                  className="form-input"
                  placeholder="gg/mm/aaaa"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Categoria</label>
                <select
                  className="form-select"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="">Seleziona categoria</option>
                  <option value="web">Sviluppo Web</option>
                  <option value="mobile">App Mobile</option>
                  <option value="design">Design</option>
                  <option value="consulting">Consulenza</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priorità</label>
                <select
                  className="form-select"
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <option value="low">Bassa</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tariffa Oraria (€)</label>
              <input
                type="number"
                className="form-input"
                placeholder="75"
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
              />
            </div>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Annulla
            </button>
            <button type="submit" className="btn btn--primary">
              Crea Progetto
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

