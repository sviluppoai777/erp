import React, { useState } from 'react'
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'
import { AuthService } from '@services/authService'
import { useAuthStore } from '@stores/authStore'

interface LoginFormProps {
  onSwitchToRegister: () => void
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const { setUser, setAppUser } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const appUser = await AuthService.login(formData.email, formData.password)
      setAppUser(appUser)
      setUser(appUser as any) // Temporary cast
    } catch (error: any) {
      setError(error.message || 'Errore durante il login')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <span className="text-white font-bold text-2xl">EK</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Benvenuto</h2>
        <p className="text-gray-600 mt-2">Accedi al tuo account ERP Kaizen</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="inserisci@email.com"
          required
        />

        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="••••••••"
          required
        />

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => AuthService.resetPassword(formData.email)}
            className="text-sm text-primary-600 hover:text-primary-500"
          >
            Password dimenticata?
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          className="w-full"
        >
          Accedi
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Non hai un account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-primary-600 hover:text-primary-500 font-medium"
          >
            Registrati
          </button>
        </p>
      </div>
    </div>
  )
}
