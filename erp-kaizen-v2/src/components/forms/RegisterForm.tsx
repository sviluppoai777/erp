import React, { useState } from 'react'
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'
import { Select } from '@components/ui/Select'
import { AuthService } from '@services/authService'
import { useAuthStore } from '@stores/authStore'

interface RegisterFormProps {
  onSwitchToLogin: () => void
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'developer' as 'admin' | 'manager' | 'developer' | 'designer',
    department: '',
    position: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { setUser, setAppUser } = useAuthStore()

  const roleOptions = [
    { value: 'admin', label: 'Amministratore' },
    { value: 'manager', label: 'Manager' },
    { value: 'developer', label: 'Sviluppatore' },
    { value: 'designer', label: 'Designer' }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validazione password
    if (formData.password !== formData.confirmPassword) {
      setError('Le password non coincidono')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError('La password deve essere di almeno 6 caratteri')
      setLoading(false)
      return
    }

    try {
      const appUser = await AuthService.register(
        formData.email,
        formData.password,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          displayName: `${formData.firstName} ${formData.lastName}`,
          role: formData.role,
          department: formData.department,
          position: formData.position
        }
      )
      setAppUser(appUser)
      setUser(appUser as any) // Temporary cast
    } catch (error: any) {
      setError(error.message || 'Errore durante la registrazione')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, role: value as any }))
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-white font-bold text-2xl">EK</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Crea Account</h2>
        <p className="text-gray-600 mt-2">Registrati per accedere all'ERP Kaizen</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Nome"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            placeholder="Mario"
            required
          />
          <Input
            label="Cognome"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Rossi"
            required
          />
        </div>

        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="mario.rossi@azienda.com"
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Dipartimento"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
            placeholder="Sviluppo"
            required
          />
          <Input
            label="Posizione"
            name="position"
            value={formData.position}
            onChange={handleInputChange}
            placeholder="Senior Developer"
            required
          />
        </div>

        <Select
          label="Ruolo"
          options={roleOptions}
          value={formData.role}
          onChange={handleSelectChange}
          placeholder="Seleziona ruolo"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="••••••••"
          helperText="Minimo 6 caratteri"
          required
        />

        <Input
          label="Conferma Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="••••••••"
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          className="w-full"
        >
          Registrati
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Hai già un account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-primary-600 hover:text-primary-500 font-medium"
          >
            Accedi
          </button>
        </p>
      </div>
    </div>
  )
}
