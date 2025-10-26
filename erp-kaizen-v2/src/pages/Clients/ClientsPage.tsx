import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClientStore } from '@stores/clientStore'
import { NewClientModal } from '@components/modals/NewClientModal'
import type { Client } from '../../types'

export const ClientsPage: React.FC = () => {
  const { clients, loadClients, loading } = useClientStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSector, setSelectedSector] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [activeTab, setActiveTab] = useState<'active' | 'archived' | 'all'>('active')
  const [showNewClientModal, setShowNewClientModal] = useState(false)

  useEffect(() => {
    loadClients()
  }, [loadClients])

  // Filter clients based on tab
  const filteredClients = clients.filter(client => {
    if (activeTab === 'active') return client.status === 'active'
    if (activeTab === 'archived') return client.status === 'archived'
    return true
  })

  // Apply search and filters
  const displayedClients = filteredClients
    .filter(client => {
      const matchesSearch = client.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          client.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSector = selectedSector === 'all' || client.sector === selectedSector
      return matchesSearch && matchesSector
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.company.localeCompare(b.company)
      if (sortBy === 'date') return b.createdAt.toMillis() - a.createdAt.toMillis()
      return 0
    })

  const activeCount = clients.filter(c => c.status === 'active').length
  const archivedCount = clients.filter(c => c.status === 'archived').length
  const totalCount = clients.length

  return (
    <>
          {/* Page Header */}
          <div className="page-header">
            <div className="page-header__left">
              <div className="page-header__icon">👥</div>
              <div>
                <h1 className="page-header__title">Clienti ({totalCount})</h1>
                <p className="page-header__subtitle">Gestisci i tuoi clienti e le relazioni commerciali</p>
              </div>
            </div>
        <div className="page-header__right">
          <button className="icon-btn">⊞</button>
          <button className="icon-btn">☰</button>
          <button 
            className="btn btn--primary"
            onClick={() => setShowNewClientModal(true)}
          >
            Nuovo Cliente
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
                  placeholder="Cerca clienti, contatti..."
                  className="filter-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="filter-group">
              <label className="filter-label">SETTORE</label>
              <select
                className="filter-select"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
              >
                <option value="all">Tutti i settori</option>
                <option value="technology">Tecnologia</option>
                <option value="finance">Finanza</option>
                <option value="healthcare">Sanità</option>
                <option value="retail">Retail</option>
                <option value="manufacturing">Manifattura</option>
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">ORDINA PER</label>
              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Nome A-Z</option>
                <option value="date">Data creazione</option>
                <option value="revenue">Fatturato</option>
              </select>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'active' ? 'tab--active' : ''}`}
              onClick={() => setActiveTab('active')}
            >
              Attivi
              <span className="tab__badge">{activeCount}</span>
            </button>
            <button
              className={`tab ${activeTab === 'archived' ? 'tab--active' : ''}`}
              onClick={() => setActiveTab('archived')}
            >
              Archivio
              <span className="tab__badge">{archivedCount}</span>
            </button>
            <button
              className={`tab ${activeTab === 'all' ? 'tab--active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              Tutti
              <span className="tab__badge">{totalCount}</span>
            </button>
          </div>

          {/* Clients Grid */}
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Caricamento clienti...</p>
            </div>
          ) : displayedClients.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">👥</div>
              <h3 className="empty-state__title">Nessun cliente trovato</h3>
              <p className="empty-state__subtitle">
                {searchQuery ? 'Prova a modificare i filtri di ricerca' : 'Inizia aggiungendo il tuo primo cliente'}
              </p>
              {!searchQuery && (
                <button className="btn btn--primary">Aggiungi Cliente</button>
              )}
            </div>
          ) : (
            <div className="clients-grid">
              {displayedClients.map((client) => (
                <ClientCard key={client.id} client={client} />
              ))}
            </div>
          )}

      {/* New Client Modal */}
      {showNewClientModal && (
        <NewClientModal onClose={() => setShowNewClientModal(false)} />
      )}
    </>
  )
}

// Client Card Component
interface ClientCardProps {
  client: Client
}

const ClientCard: React.FC<ClientCardProps> = ({ client }) => {
  const navigate = useNavigate()
  
  const handleClick = () => {
    navigate(`/clients/${client.id}`)
  }
  
  return (
    <div className="client-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="client-card__header">
        <div className="client-card__avatar">
          {client.company.charAt(0).toUpperCase()}
        </div>
        <div className="client-card__actions">
          <button 
            className="icon-btn icon-btn--sm"
            onClick={(e) => e.stopPropagation()}
          >
            ⋮
          </button>
        </div>
      </div>
      <div className="client-card__body">
        <h3 className="client-card__title">{client.company}</h3>
        <p className="client-card__contact">👤 {client.name}</p>
        <p className="client-card__email">✉️ {client.email}</p>
        <p className="client-card__phone">📞 {client.phone}</p>
        {client.sector && (
          <span className="badge badge--secondary">{client.sector}</span>
        )}
      </div>
      <div className="client-card__footer">
        <div className="client-card__stat">
          <span className="client-card__stat-label">Progetti</span>
          <span className="client-card__stat-value">{client.totalProjects}</span>
        </div>
        <div className="client-card__stat">
          <span className="client-card__stat-label">Fatturato</span>
          <span className="client-card__stat-value">€{client.totalRevenue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  )
}
