import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useClientStore } from '@stores/clientStore'
import { useProjectStore } from '@stores/projectStore'
import { Avatar } from '@components/ui'
import type { Project } from '../types'

export const ClientDetail: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { clients } = useClientStore()
  
  // Trova il cliente
  const client = clients.find(c => c.id === clientId)
  
  // Determina tab attiva dall'URL
  const getActiveTab = () => {
    const path = location.pathname
    if (path.includes('/progetti')) return 'progetti'
    if (path.includes('/fatture')) return 'fatture'
    if (path.includes('/comunicazioni')) return 'comunicazioni'
    if (path.includes('/files')) return 'files'
    return 'overview'
  }
  
  const [activeTab, setActiveTab] = useState(getActiveTab())
  
  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    navigate(`/clients/${clientId}/${tab === 'overview' ? '' : tab}`)
  }
  
  if (!client) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Cliente non trovato</h2>
          <p className="text-gray-600 mb-4">Il cliente richiesto non esiste</p>
          <button 
            onClick={() => navigate('/clients')}
            className="btn btn--primary"
          >
            Torna alla lista clienti
          </button>
        </div>
      </div>
    )
  }
  
  // Utility functions
  const formatDate = (timestamp: any) => {
    if (!timestamp) return ''
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('it-IT', { month: 'short', year: 'numeric' })
  }
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }
  
  const clientName = client.nomeCommerciale || client.company || client.ragioneSociale
  const clientSince = formatDate(client.clienteDal || client.createdAt)
  const clientCode = client.clienteId || '#' + client.id.substring(0, 6).toUpperCase()
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <button
          onClick={() => navigate('/clients')}
          className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2"
        >
          ← Torna a Clienti
        </button>
      </div>
      
      {/* Hero Card */}
      <div className="client-hero-card">
        <div className="container mx-auto px-6 py-8">
          {/* Top Section */}
          <div className="flex justify-between items-start mb-8">
            {/* Left: Avatar + Info */}
            <div className="flex items-start gap-4">
              <Avatar
                name={clientName}
                src={client.avatar}
                size="2xl"
                color={client.colore}
              />
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {clientName}
                </h1>
                <p className="text-blue-100 text-sm">
                  Cliente dal: {clientSince} • ID: {clientCode} • {client.settore || client.sector}
                </p>
              </div>
            </div>
            
            {/* Right: Actions */}
            <div className="flex gap-2">
              <button className="btn btn--white">
                ✏️ Modifica
              </button>
              <button className="btn btn--white">
                ⋮
              </button>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 pt-6 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">
                {client.stats?.progettiTotali || client.totalProjects || 0}
              </div>
              <div className="text-blue-100 text-sm">Progetti</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">
                {formatCurrency(client.stats?.valoreTotale || client.totalRevenue || 0)}
              </div>
              <div className="text-blue-100 text-sm">Valore Totale</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">
                {client.soddisfazione ? `⭐ ${client.soddisfazione.toFixed(1)}` : '—'}
              </div>
              <div className="text-blue-100 text-sm">Soddisfazione</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            <button
              className={`tab ${activeTab === 'overview' ? 'tab--active' : ''}`}
              onClick={() => handleTabChange('overview')}
            >
              Overview
            </button>
            <button
              className={`tab ${activeTab === 'progetti' ? 'tab--active' : ''}`}
              onClick={() => handleTabChange('progetti')}
            >
              Progetti
              <span className="tab__badge">{client.stats?.progettiTotali || 0}</span>
            </button>
            <button
              className={`tab ${activeTab === 'fatture' ? 'tab--active' : ''}`}
              onClick={() => handleTabChange('fatture')}
            >
              Fatture
              <span className="tab__badge">{client.stats?.fattureTotali || 0}</span>
            </button>
            <button
              className={`tab ${activeTab === 'comunicazioni' ? 'tab--active' : ''}`}
              onClick={() => handleTabChange('comunicazioni')}
            >
              Comunicazioni
              <span className="tab__badge">{client.stats?.comunicazioniTotali || 0}</span>
            </button>
            <button
              className={`tab ${activeTab === 'files' ? 'tab--active' : ''}`}
              onClick={() => handleTabChange('files')}
            >
              Files
              <span className="tab__badge">{client.stats?.filesTotali || 0}</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'overview' && <OverviewTab client={client} />}
        {activeTab === 'progetti' && <ProjectsTab client={client} />}
        {activeTab === 'fatture' && <FattureTab client={client} />}
        {activeTab === 'comunicazioni' && <ComunicazioniTab client={client} />}
        {activeTab === 'files' && <FilesTab client={client} />}
      </div>
    </div>
  )
}

// Tab Components (placeholder per ora)
const OverviewTab: React.FC<{ client: any }> = ({ client }) => {
  const formatAddress = () => {
    const addr = client.indirizzo || client.address
    if (!addr) return 'Non disponibile'
    return `${addr.street}, ${addr.zipCode} ${addr.city} (${addr.state})`
  }
  
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Informazioni Cliente */}
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">📋</span>
          <h2 className="text-lg font-bold">Informazioni Cliente</h2>
        </div>
        
        <div className="space-y-3">
          <InfoRow label="Ragione Sociale" value={client.ragioneSociale || client.company} />
          <InfoRow label="Settore" value={client.settore || client.sector} />
          <InfoRow 
            label="Contatto Principale" 
            value={client.contattoPrincipale?.nome || client.name} 
          />
          <InfoRow 
            label="Email" 
            value={client.contattoPrincipale?.email || client.email}
            type="email"
          />
          <InfoRow 
            label="Telefono" 
            value={client.contattoPrincipale?.telefono || client.phone}
            type="tel"
          />
          <InfoRow 
            label="Indirizzo" 
            value={formatAddress()}
            multiline
          />
        </div>
      </div>
      
      {/* Statistiche */}
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">📊</span>
          <h2 className="text-lg font-bold">Statistiche</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Progetti Totali</span>
              <span className="text-xl font-bold">{client.stats?.progettiTotali || 0}</span>
            </div>
            <div className="pl-4 space-y-1 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>├─ Attivi</span>
                <span className="font-semibold text-blue-600">{client.stats?.progettiAttivi || 0}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>├─ Completati</span>
                <span className="font-semibold text-green-600">{client.stats?.progettiCompletati || 0}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>└─ In pausa</span>
                <span className="font-semibold text-gray-400">{client.stats?.progettiInPausa || 0}</span>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-4">
            <StatRow 
              label="Valore Totale" 
              value={`€${(client.stats?.valoreTotale || 0).toLocaleString()}`}
              highlight
            />
            <StatRow 
              label="Fatturato" 
              value={`€${(client.stats?.fatturatoTotale || 0).toLocaleString()}`}
              subtitle={client.stats?.percentualeFatturato ? `(${client.stats.percentualeFatturato}%)` : ''}
            />
            <StatRow 
              label="Margine Medio" 
              value={client.stats?.margineMedio ? `${client.stats.margineMedio}%` : '—'}
            />
          </div>
          
          {client.soddisfazione && (
            <div className="border-t pt-4">
              <StatRow 
                label="Soddisfazione" 
                value={
                  <div className="flex items-center gap-2">
                    <span>{'⭐'.repeat(Math.round(client.soddisfazione))}</span>
                    <span className="text-sm">({client.soddisfazione.toFixed(1)}/5)</span>
                  </div>
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const ProjectsTab: React.FC<{ client: any }> = ({ client }) => {
  const { projects, loadProjects } = useProjectStore()
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const load = async () => {
      await loadProjects()
      setLoading(false)
    }
    load()
  }, [loadProjects])
  
  // Filtra progetti per questo cliente
  const clientProjects = projects.filter(p => p.clientId === client.id)
  const activeProjects = clientProjects.filter(p => p.status === 'active')
  
  if (loading) {
    return <div className="text-center py-8 text-gray-600">Caricamento progetti...</div>
  }
  
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📊</span>
          <h2 className="text-xl font-bold">Progetti Attivi ({activeProjects.length})</h2>
        </div>
        {clientProjects.length > 0 && (
          <button className="text-primary-600 text-sm font-medium hover:underline">
            Vedi tutti →
          </button>
        )}
      </div>
      
      {/* Projects List */}
      {clientProjects.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nessun progetto</h3>
          <p className="text-gray-600 mb-4">Questo cliente non ha ancora progetti associati</p>
          <button className="btn btn--primary">+ Nuovo Progetto</button>
        </div>
      ) : (
        <div className="space-y-4">
          {activeProjects.map(project => (
            <ProjectCardDetail key={project.id} project={project} />
          ))}
        </div>
      )}
      
      {/* Comunicazioni Recenti Section */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💬</span>
            <h2 className="text-xl font-bold">Comunicazioni Recenti</h2>
          </div>
          <button className="btn btn--primary">+ Nuova Comunicazione</button>
        </div>
        
        {/* Timeline comunicazioni */}
        <div className="space-y-4">
          <CommunicationItem
            type="email"
            title='Email - "Approvazione Design Homepage"'
            participants="Sara → Marco Bini"
            date="12 Gen 2025 10:30"
          />
          <CommunicationItem
            type="call"
            title='Call - "Kick-off E-commerce Project"'
            participants="Durata: 1h 30min"
            date="10 Gen 2025 15:00"
          />
          <CommunicationItem
            type="meeting"
            title='Meeting - "Presentazione Proposta Commerciale"'
            participants="Partecipanti: Sara, Marco B., Luca"
            date="8 Gen 2025 11:00"
          />
        </div>
        
        <div className="text-center mt-6">
          <button className="text-gray-600 text-sm hover:text-gray-900">
            Vedi tutte le comunicazioni →
          </button>
        </div>
      </div>
    </div>
  )
}

// Project Card Detail Component
interface ProjectCardDetailProps {
  project: Project
}

const ProjectCardDetail: React.FC<ProjectCardDetailProps> = ({ project }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }
  
  const formatDate = (timestamp: any) => {
    if (!timestamp) return ''
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })
  }
  
  const getProgressColor = (progress: number) => {
    if (progress >= 80) return '#10B981'
    if (progress >= 40) return '#F59E0B'
    return '#EF4444'
  }
  
  // Calcola progress (assumiamo 0 per ora, TODO: aggiungere campo progress)
  const progress = Math.floor(Math.random() * 100) // Placeholder
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">{progress}%</div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full transition-all"
            style={{
              width: `${progress}%`,
              backgroundColor: getProgressColor(progress)
            }}
          />
        </div>
      </div>
      
      {/* Info Row */}
      <div className="flex items-center gap-6 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span>💰</span>
          <span>{formatCurrency(project.budget)}</span>
        </div>
        <div className="flex items-center gap-1">
          <span>👤</span>
          <span>PM: Sara</span>
        </div>
        <div className="flex items-center gap-1">
          <span>📅</span>
          <span>Scadenza: {formatDate(project.endDate)}</span>
        </div>
      </div>
    </div>
  )
}

// Communication Item Component
interface CommunicationItemProps {
  type: 'email' | 'call' | 'meeting'
  title: string
  participants: string
  date: string
}

const CommunicationItem: React.FC<CommunicationItemProps> = ({ type, title, participants, date }) => {
  const getIcon = () => {
    switch (type) {
      case 'email': return '📧'
      case 'call': return '📞'
      case 'meeting': return '👥'
    }
  }
  
  const getColor = () => {
    switch (type) {
      case 'email': return '#3B82F6'
      case 'call': return '#10B981'
      case 'meeting': return '#8B5CF6'
    }
  }
  
  return (
    <div className="flex gap-4 items-start">
      {/* Icon */}
      <div 
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2"
        style={{ borderColor: getColor(), backgroundColor: 'white' }}
      >
        <span className="text-lg">{getIcon()}</span>
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-gray-900">{title}</h4>
            <p className="text-sm text-gray-500 mt-1">{participants}</p>
          </div>
          <span className="text-sm text-gray-500">{date}</span>
        </div>
      </div>
    </div>
  )
}

const FattureTab: React.FC<{ client: any }> = () => (
  <div>
    <h2 className="text-xl font-bold mb-4">Fatture</h2>
    <p className="text-gray-600">Coming soon...</p>
  </div>
)

const ComunicazioniTab: React.FC<{ client: any }> = () => (
  <div>
    <h2 className="text-xl font-bold mb-4">Comunicazioni</h2>
    <p className="text-gray-600">Coming soon...</p>
  </div>
)

const FilesTab: React.FC<{ client: any }> = () => (
  <div>
    <h2 className="text-xl font-bold mb-4">Files</h2>
    <p className="text-gray-600">Coming soon...</p>
  </div>
)

// Utility Components
interface InfoRowProps {
  label: string
  value: string
  type?: 'text' | 'email' | 'tel'
  multiline?: boolean
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value, type = 'text', multiline = false }) => (
  <div className={`flex ${multiline ? 'flex-col gap-1' : 'justify-between'} py-3 border-b border-gray-100 last:border-0`}>
    <span className="text-sm text-gray-500 font-medium">{label}</span>
    <span className={`text-sm text-gray-900 font-semibold ${multiline ? '' : 'text-right'}`}>
      {type === 'email' ? (
        <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
          {value}
        </a>
      ) : type === 'tel' ? (
        <a href={`tel:${value}`} className="text-blue-600 hover:underline">
          {value}
        </a>
      ) : (
        value
      )}
    </span>
  </div>
)

interface StatRowProps {
  label: string
  value: React.ReactNode
  subtitle?: string
  highlight?: boolean
}

const StatRow: React.FC<StatRowProps> = ({ label, value, subtitle, highlight = false }) => (
  <div className="flex justify-between py-2">
    <span className={`text-sm ${highlight ? 'font-semibold' : 'font-medium'} text-gray-700`}>
      {label}
    </span>
    <div className="text-right">
      <div className={`text-sm ${highlight ? 'text-lg font-bold' : 'font-semibold'} text-gray-900`}>
        {value}
      </div>
      {subtitle && <div className="text-xs text-green-600 font-medium">{subtitle}</div>}
    </div>
  </div>
)

