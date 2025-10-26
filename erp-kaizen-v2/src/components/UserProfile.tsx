import React, { useState } from 'react'
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'
import { Select } from '@components/ui/Select'
import { useAuth } from '@hooks/useAuth'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'

export const UserProfile: React.FC = () => {
  const { user, logout } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    displayName: user?.displayName || '',
    department: user?.department || '',
    position: user?.position || '',
    hourlyRate: user?.hourlyRate || 0,
    skills: user?.skills?.join(', ') || '',
    preferences: {
      timezone: user?.preferences?.timezone || 'Europe/Rome',
      language: user?.preferences?.language || 'it',
      theme: user?.preferences?.theme || 'light'
    }
  })

  const timezoneOptions = [
    { value: 'Europe/Rome', label: 'Europa/Roma' },
    { value: 'Europe/London', label: 'Europa/Londra' },
    { value: 'America/New_York', label: 'America/New York' },
    { value: 'Asia/Tokyo', label: 'Asia/Tokyo' }
  ]

  const languageOptions = [
    { value: 'it', label: 'Italiano' },
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' }
  ]

  const themeOptions = [
    { value: 'light', label: 'Chiaro' },
    { value: 'dark', label: 'Scuro' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    if (name.startsWith('preferences.')) {
      const prefKey = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: value
        }
      }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSelectChange = (field: string, value: string) => {
    if (field.startsWith('preferences.')) {
      const prefKey = field.split('.')[1]
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: value
        }
      }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
  }

  const handleSave = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const skillsArray = formData.skills.split(',').map(skill => skill.trim()).filter(Boolean)
      
      await updateDoc(doc(db, 'users', user!.id), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        displayName: formData.displayName,
        department: formData.department,
        position: formData.position,
        hourlyRate: Number(formData.hourlyRate),
        skills: skillsArray,
        preferences: formData.preferences,
        updatedAt: new Date()
      })

      setSuccess('Profilo aggiornato con successo!')
      setIsEditing(false)
    } catch (error: any) {
      setError(error.message || 'Errore durante l\'aggiornamento del profilo')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      displayName: user?.displayName || '',
      department: user?.department || '',
      position: user?.position || '',
      hourlyRate: user?.hourlyRate || 0,
      skills: user?.skills?.join(', ') || '',
      preferences: {
        timezone: user?.preferences?.timezone || 'Europe/Rome',
        language: user?.preferences?.language || 'it',
        theme: user?.preferences?.theme || 'light'
      }
    })
    setIsEditing(false)
    setError('')
    setSuccess('')
  }

  if (!user) return null

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </span>
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-gray-900">{user.displayName}</h1>
              <p className="text-gray-600">{user.position} • {user.department}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} variant="secondary">
                Modifica Profilo
              </Button>
            ) : (
              <>
                <Button onClick={handleCancel} variant="ghost">
                  Annulla
                </Button>
                <Button 
                  onClick={handleSave} 
                  variant="primary" 
                  loading={loading}
                >
                  Salva
                </Button>
              </>
            )}
            <Button onClick={logout} variant="danger">
              Logout
            </Button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-md p-4 mb-6">
            <p className="text-green-600 text-sm">{success}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Informazioni Personali</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Nome"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
                <Input
                  label="Cognome"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </div>
              <Input
                label="Nome Completo"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Dipartimento"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
                <Input
                  label="Posizione"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </div>
              <Input
                label="Tariffa Oraria (€)"
                name="hourlyRate"
                type="number"
                value={formData.hourlyRate}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Preferenze</h3>
            <div className="space-y-4">
              <Select
                label="Fuso Orario"
                options={timezoneOptions}
                value={formData.preferences.timezone}
                onChange={(value) => handleSelectChange('preferences.timezone', value)}
                disabled={!isEditing}
              />
              <Select
                label="Lingua"
                options={languageOptions}
                value={formData.preferences.language}
                onChange={(value) => handleSelectChange('preferences.language', value)}
                disabled={!isEditing}
              />
              <Select
                label="Tema"
                options={themeOptions}
                value={formData.preferences.theme}
                onChange={(value) => handleSelectChange('preferences.theme', value)}
                disabled={!isEditing}
              />
              <Input
                label="Skills"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                placeholder="React, TypeScript, Node.js"
                helperText="Separate le skills con virgole"
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Informazioni Account</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <p className="mt-1 text-sm text-gray-900">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Ruolo</label>
              <p className="mt-1 text-sm text-gray-900">{user.role}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Stato</label>
              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {user.isActive ? 'Attivo' : 'Inattivo'}
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Ultimo Accesso</label>
              <p className="mt-1 text-sm text-gray-900">
                {user.lastLogin ? new Date(user.lastLogin.seconds * 1000).toLocaleDateString('it-IT') : 'Mai'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
