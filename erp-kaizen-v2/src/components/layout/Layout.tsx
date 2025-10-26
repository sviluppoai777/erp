import React from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="main-container">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar__left">
          <div className="logo">
            <div className="logo__icon">EK</div>
            <h1 className="logo__text">ERP Kaizen</h1>
          </div>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Cmd+K: cerca progetti, task, persone..." 
              className="search-input"
            />
          </div>
        </div>
        <div className="top-bar__right">
          <button className="icon-btn notification-btn">
            🔔
            <span className="notification-badge">3</span>
          </button>
          <button className="icon-btn">⚡</button>
          <button className="icon-btn">☀️</button>
          <div className="user-menu">
            <div className="avatar">MR</div>
            <div className="user-name">Mario Rossi</div>
            <button className="dropdown-btn">▼</button>
          </div>
          <button className="icon-btn">D</button>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar__section">
            <Link to="/" className={`sidebar__item ${isActive('/') ? 'sidebar__item--active' : ''}`}>
              <span className="sidebar__icon">🏠</span>
              <span className="sidebar__text">Dashboard</span>
            </Link>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">CLIENTI</div>
            <Link to="/clients" className={`sidebar__item ${isActive('/clients') ? 'sidebar__item--active' : ''}`}>
              <span className="sidebar__text">Lista Clienti</span>
            </Link>
            <div className="sidebar__item">
              <span className="sidebar__text">Attivi</span>
              <span className="sidebar__badge">10</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Archivio</span>
              <span className="sidebar__badge">2</span>
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">PROGETTI</div>
            <Link to="/projects" className={`sidebar__item ${isActive('/projects') ? 'sidebar__item--active' : ''}`}>
              <span className="sidebar__text">Tutti i Progetti</span>
            </Link>
            <div className="sidebar__item">
              <span className="sidebar__text">In Corso</span>
              <span className="sidebar__badge">5</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">In Pausa</span>
              <span className="sidebar__badge">2</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Completati</span>
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">TEAM</div>
            <div className="sidebar__item">
              <span className="sidebar__text">Gestione Team</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Skills Matrix</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Capacity Planning</span>
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">KAIZEN</div>
            <div className="sidebar__item">
              <span className="sidebar__text">Dashboard</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Sprechi</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Suggerimenti</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Metriche</span>
            </div>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">WORKFLOW</div>
            <div className="sidebar__item">
              <span className="sidebar__text">Kanban</span>
            </div>
            <div className="sidebar__item">
              <span className="sidebar__text">Timeline Gantt</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  )
}

