import React, { useState } from 'react'
import { useClientStore } from '@stores/clientStore'

interface NewClientModalProps {
  onClose: () => void
}

export const NewClientModal: React.FC<NewClientModalProps> = ({ onClose }) => {
  const { createClient } = useClientStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    vatNumber: '',
    sector: 'technology',
    status: 'active',
    priority: 'medium',
    assignedTo: 'user1',
    source: '',
    notes: '',
    // Address fields
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Italia'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      await createClient({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        website: formData.website,
        vatNumber: formData.vatNumber,
        sector: formData.sector,
        status: formData.status as 'active' | 'inactive' | 'prospect' | 'archived',
        priority: formData.priority as 'low' | 'medium' | 'high',
        assignedTo: formData.assignedTo,
        source: formData.source,
        notes: formData.notes,
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        },
        documents: [],
        totalProjects: 0,
        totalRevenue: 0
      } as any)
      
      onClose()
    } catch (error) {
      console.error('Error creating client:', error)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal--large" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div className="modal__title-wrapper">
            <span className="modal__icon">👥</span>
            <h2 className="modal__title">Nuovo Cliente</h2>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal__body">
            {/* Row 1: Nome Azienda + Nome Contatto */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nome Azienda *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Es: Tech Solutions S.r.l."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Nome Contatto *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Es: Mario Rossi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Row 2: Email + Telefono */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="contatto@azienda.it"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefono *</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+39 123 456 7890"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Row 3: Sito Web + P. IVA */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Sito Web</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://www.azienda.it"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">P. IVA</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="IT12345678901"
                  value={formData.vatNumber}
                  onChange={(e) => setFormData({ ...formData, vatNumber: e.target.value })}
                />
              </div>
            </div>

            {/* Row 4: Via (full width) */}
            <div className="form-group">
              <label className="form-label">Via</label>
              <input
                type="text"
                className="form-input"
                placeholder="Via Roma, 123"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              />
            </div>

            {/* Row 5: Città + Provincia */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Città</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Milano"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Provincia</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="MI"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                />
              </div>
            </div>

            {/* Row 6: CAP + Paese */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">CAP</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="20100"
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Paese</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Italia"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                />
              </div>
            </div>

            {/* Row 7: Settore + Priorità */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Settore</label>
                <select
                  className="form-select"
                  value={formData.sector}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                >
                  <option value="technology">Tecnologia</option>
                  <option value="finance">Finanza</option>
                  <option value="healthcare">Sanità</option>
                  <option value="retail">Retail</option>
                  <option value="manufacturing">Manifattura</option>
                  <option value="consulting">Consulenza</option>
                  <option value="education">Educazione</option>
                  <option value="other">Altro</option>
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

            {/* Row 8: Stato + Provenienza */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Stato</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="active">Attivo</option>
                  <option value="prospect">Prospect</option>
                  <option value="inactive">Inattivo</option>
                  <option value="archived">Archiviato</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Provenienza</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Es: Referral, LinkedIn, ecc."
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                />
              </div>
            </div>

            {/* Row 9: Note (full width) */}
            <div className="form-group">
              <label className="form-label">Note</label>
              <textarea
                className="form-textarea"
                placeholder="Note aggiuntive sul cliente..."
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Annulla
            </button>
            <button type="submit" className="btn btn--primary">
              Crea Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

