import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

interface LoginPageProps {
  onLoginSuccess: (username: string) => void
}

const BANCO = {
  blue: '#0057B8',
  blueDark: '#003d8f',
  green: '#00B050',
  cyan: '#00e5ff',
  cyanBorder: 'var(--cca-cyan-border)',
  bgMain: 'var(--cca-page-bg)',
  bgMid: 'var(--cca-page-bg-mid)',
  bgEnd: 'var(--cca-page-bg-end)',
  bgCard: 'var(--cca-card-bg)',
  textMuted: 'var(--cca-text-muted)',
  textPrimary: 'var(--cca-text-primary)',
  inputBg: 'var(--cca-input-bg)',
  inputBorder: 'var(--cca-input-border)',
  inputText: 'var(--cca-input-text)',
  cardShadow: 'var(--cca-card-shadow)',
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const demoCredentials = {
    username: 'admin',
    password: '123456',
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedUsername = username.trim()
    const trimmedPassword = password.trim()

    if (
      trimmedUsername === demoCredentials.username &&
      trimmedPassword === demoCredentials.password
    ) {
      setError('')
      onLoginSuccess(trimmedUsername)
      setTimeout(() => {
        navigate('/criptogramas')
      }, 100)
      return
    }

    setError('Credenciales invalidas. Intenta nuevamente.')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{
        background: `radial-gradient(circle at 20% 20%, rgba(0,87,184,0.2), transparent 45%), linear-gradient(150deg, ${BANCO.bgMain} 0%, ${BANCO.bgMid} 55%, ${BANCO.bgEnd} 100%)`,
      }}
    >
      <div
        className="w-full max-w-md rounded-2xl p-7"
        style={{
          background: BANCO.bgCard,
          border: `1px solid ${BANCO.cyanBorder}`,
          boxShadow: BANCO.cardShadow,
        }}
      >
        <h1
          className="text-2xl font-bold text-center mb-2"
          style={{ color: BANCO.textPrimary, fontFamily: "'PT Sans', sans-serif" }}
        >
          Acceso Seguro
        </h1>
        <p className="text-xs text-center mb-6" style={{ color: BANCO.textMuted }}>
          Ingresa tus credenciales para continuar al segundo factor.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs block mb-1" style={{ color: BANCO.cyan }}>
              Usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full px-3 py-2 rounded text-sm outline-none"
              style={{
                background: BANCO.inputBg,
                border: `1px solid ${BANCO.inputBorder}`,
                color: BANCO.inputText,
                fontFamily: "'PT Sans', sans-serif",
              }}
            />
          </div>

          <div>
            <label className="text-xs block mb-1" style={{ color: BANCO.cyan }}>
              Contrasena
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="123456"
              className="w-full px-3 py-2 rounded text-sm outline-none"
              style={{
                background: BANCO.inputBg,
                border: `1px solid ${BANCO.inputBorder}`,
                color: BANCO.inputText,
                fontFamily: "'PT Sans', sans-serif",
              }}
            />
          </div>

          {error && (
            <p className="text-xs" style={{ color: '#ff8a8a' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-semibold tracking-wider"
            style={{
              background: `linear-gradient(135deg, ${BANCO.blueDark}, ${BANCO.blue})`,
              border: `1px solid ${BANCO.green}`,
              color: '#ffffff',
              fontFamily: "'PT Sans', sans-serif",
            }}
          >
            Continuar
          </button>
        </form>

        <p className="mt-5 text-[11px] text-center" style={{ color: BANCO.textMuted }}>
         usuario <strong>admin</strong> y contrasena <strong>123456</strong>
        </p>
      </div>
    </div>
  )
}
