import React from 'react'

export const Dashboard: React.FC = () => {
  return (
    <>
          <div className="welcome">
            <h1 className="welcome__title">
              Buongiorno, Mario! Ecco la tua giornata 👋
            </h1>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card stat-card--today">
              <div className="stat-card__icon">🎯</div>
              <div className="stat-card__content">
                <h3 className="stat-card__title">TODAY</h3>
                <p className="stat-card__value">5 task</p>
                <p className="stat-card__subtitle">per te (R)</p>
              </div>
            </div>
            
            <div className="stat-card stat-card--bottleneck">
              <div className="stat-card__icon">⚠️</div>
              <div className="stat-card__content">
                <h3 className="stat-card__title">BOTTLENECK</h3>
                <p className="stat-card__value">2 pending</p>
                <p className="stat-card__subtitle">approval</p>
              </div>
            </div>
            
            <div className="stat-card stat-card--done">
              <div className="stat-card__icon">✅</div>
              <div className="stat-card__content">
                <h3 className="stat-card__title">DONE</h3>
                <p className="stat-card__value">12 task</p>
                <p className="stat-card__subtitle">oggi</p>
              </div>
            </div>
            
            <div className="stat-card stat-card--ideas">
              <div className="stat-card__icon">💡</div>
              <div className="stat-card__content">
                <h3 className="stat-card__title">IDEAS</h3>
                <p className="stat-card__value">3 new</p>
                <p className="stat-card__subtitle">Kaizen</p>
              </div>
            </div>
          </div>

          {/* Priority Section */}
          <div className="priority-section">
            <div className="priority-header">
              <span className="priority-icon">🔥</span>
              <span className="priority-title">PRIORITÀ OGGI - I tuoi task (R) + Approvazioni (A)</span>
            </div>

            {/* Task Item */}
            <div className="priority-item">
              <div className="priority-item__left">
                <div className="priority-item__icon priority-item__icon--task">R</div>
                <div className="priority-item__content">
                  <h4 className="priority-item__title">Implementare login OAuth - Progetto WebApp XYZ</h4>
                  <div className="priority-item__meta">
                    <span className="priority-item__meta-item">4h stimate</span>
                    <span className="priority-item__meta-item">Frontend</span>
                    <span className="priority-item__meta-item">Due: oggi 18:00</span>
                  </div>
                </div>
              </div>
              <div className="priority-item__right">
                <div className="priority-item__actions">
                  <button className="btn btn--primary btn--sm">► Start</button>
                  <button className="btn btn--success btn--sm">✓ Complete</button>
                  <button className="btn btn--ghost btn--sm">3 commenti</button>
                </div>
                <div className="priority-item__timer">
                  <div className="timer-display">
                    <span className="timer-circle">●</span>
                    <span className="timer-text">0m 0s</span>
                  </div>
                  <div className="timer-controls">
                    <button className="timer-btn">▶</button>
                    <button className="timer-btn">⏸</button>
                    <button className="timer-btn">🔄</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Approval Item */}
            <div className="priority-item">
              <div className="priority-item__left">
                <div className="priority-item__icon priority-item__icon--approval">A</div>
                <div className="priority-item__content">
                  <h4 className="priority-item__title">APPROVA: Design Homepage - Cliente ABC Corp</h4>
                  <div className="priority-item__meta">
                    <span className="priority-item__meta-item">by Sara</span>
                    <span className="priority-item__meta-item">In attesa da: 8h</span>
                    <span className="priority-item__meta-item">Scade in: 4h 🕐</span>
                  </div>
                </div>
              </div>
              <div className="priority-item__right">
                <div className="priority-item__actions">
                  <button className="btn btn--ghost btn--sm">Review</button>
                  <button className="btn btn--success btn--sm">✓ Approva</button>
                  <button className="btn btn--danger btn--sm">X Reject</button>
                  <button className="btn btn--ghost btn--sm">Commenta</button>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="comments-section">
              <button className="comments-toggle">Mostra 3 commenti</button>
              <div className="comment-input-group">
                <input 
                  type="text" 
                  placeholder="Aggiungi un commento..." 
                  className="comment-input"
                />
                <button className="btn btn--primary btn--sm">Invia</button>
              </div>
            </div>
          </div>
    </>
  )
}