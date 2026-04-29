import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

interface CodigoPageProps {
  onCodeSuccess: () => void
  onBackToLogin: () => void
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

export default function CodigoPage({ onCodeSuccess, onBackToLogin }: CodigoPageProps) {
  const navigate = useNavigate()
  const [codigo, setCodigo] = useState('')
  const [error, setError] = useState('')

  const codigoFormateado = useMemo(() => codigo.padEnd(6, '•'), [codigo])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (codigo.length !== 6) {
      setError('Debes ingresar un codigo de 6 digitos.')
      return
    }

    setError('')
    onCodeSuccess()
    navigate('/criptogramas')
  }

  const handleCodigoChange = (rawValue: string) => {
    const soloNumeros = rawValue.replace(/\D/g, '').slice(0, 6)
    setCodigo(soloNumeros)
  }

  const volverLogin = () => {
    onBackToLogin()
    navigate('/login')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{
        background: `radial-gradient(circle at 80% 20%, rgba(0,176,80,0.2), transparent 40%), linear-gradient(150deg, ${BANCO.bgMain} 0%, ${BANCO.bgMid} 55%, ${BANCO.bgEnd} 100%)`,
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
          Verificacion 2FA
        </h1>
        <p className="text-xs text-center mb-6" style={{ color: BANCO.textMuted }}>
          Ingresa el codigo de 6 digitos para continuar.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs block mb-1" style={{ color: BANCO.cyan }}>
              Codigo de seguridad
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={codigo}
              onChange={e => handleCodigoChange(e.target.value)}
              placeholder="000000"
              className="w-full px-3 py-2 rounded text-sm outline-none text-center tracking-[0.4em]"
              style={{
                background: BANCO.inputBg,
                border: `1px solid ${BANCO.inputBorder}`,
                color: BANCO.inputText,
                fontFamily: "'PT Sans', sans-serif",
              }}
            />
            <p className="mt-2 text-[11px] text-center" style={{ color: BANCO.textMuted }}>
              Estado: {codigoFormateado}
            </p>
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
              background: `linear-gradient(135deg, ${BANCO.blueDark}, ${BANCO.green})`,
              border: `1px solid ${BANCO.green}`,
              color: '#ffffff',
              fontFamily: "'PT Sans', sans-serif",
            }}
          >
            Validar Codigo
          </button>
        </form>

        <button
          type="button"
          onClick={volverLogin}
          className="w-full mt-4 text-xs underline underline-offset-2"
          style={{ color: BANCO.textMuted }}
        >
          Volver al login
        </button>
      </div>
    </div>
  )
}
