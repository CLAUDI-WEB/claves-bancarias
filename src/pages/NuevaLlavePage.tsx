import { useMemo, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import ServiceStatusBadge from '../components/ServiceStatusBadge'

const BANCO = {
  blue: '#0057B8',
  blueDark: '#003d8f',
  green: '#00B050',
  greenDark: '#007a3d',
  cyan: '#00e5ff',
  cyanBorder: 'var(--cca-cyan-border)',
  bgMain: 'var(--cca-page-bg)',
  bgMid: 'var(--cca-page-bg-mid)',
  bgEnd: 'var(--cca-page-bg-end)',
  bgCard: 'var(--cca-card-bg)',
  bgPanel: 'var(--cca-panel-bg)',
  textMuted: 'var(--cca-text-muted)',
  textPrimary: 'var(--cca-text-primary)',
  inputBg: 'var(--cca-input-bg)',
  inputBorder: 'var(--cca-input-border)',
  inputText: 'var(--cca-input-text)',
  optionText: 'var(--cca-option-text)',
  cardShadow: 'var(--cca-card-shadow)',
  softCyanBg: 'var(--cca-soft-cyan-bg)',
  softCyanBorder: 'var(--cca-soft-cyan-border)',
}

interface NuevaLlavePageProps {
  username: string
  onLogout: () => void
}

interface LlaveGuardada {
  id: number
  nombreBanco: string
  tipoLlave: string
  kcvCombinado: string
}

const TIPOS_LLAVE = ['TMK', 'ZMK', 'TPK', 'PVK', 'CVK']

function generarComponenteAleatorio(longitud = 32) {
  const chars = '0123456789ABCDEF'
  let result = ''

  for (let i = 0; i < longitud; i += 1) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }

  return result
}

function generarKcvCombinadoMock(componente1: string, componente2: string) {
  const base = `${componente1.trim().toUpperCase()}|${componente2.trim().toUpperCase()}`
  let hash = 0

  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) >>> 0
  }

  const hex = hash.toString(16).toUpperCase().padStart(12, '0')
  return `${hex.slice(0, 4)} ${hex.slice(4, 8)} ${hex.slice(8, 12)}`
}

export default function NuevaLlavePage({ username, onLogout }: NuevaLlavePageProps) {
  const [nombreBanco, setNombreBanco] = useState('')
  const [tipoLlave, setTipoLlave] = useState('')
  const [componente1, setComponente1] = useState('')
  const [componente2, setComponente2] = useState('')
  const [mostrarKcv, setMostrarKcv] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [llavesGuardadas, setLlavesGuardadas] = useState<LlaveGuardada[]>([])

  const kcvCombinado = useMemo(() => {
    const comp1 = componente1.trim()
    const comp2 = componente2.trim()

    if (!comp1 || !comp2) return ''
    return generarKcvCombinadoMock(comp1, comp2)
  }, [componente1, componente2])

  const limpiarFormulario = () => {
    setNombreBanco('')
    setTipoLlave('')
    setComponente1('')
    setComponente2('')
    setMostrarKcv(false)
    setError('')
  }

  const calcularKcv = () => {
    if (!componente1.trim() || !componente2.trim()) {
      setError('Debes ingresar ambos componentes para calcular el KCV combinado.')
      return
    }

    setError('')
    setMostrarKcv(true)
  }

  const guardarEnHsm = () => {
    if (!nombreBanco.trim() || !tipoLlave.trim()) {
      setError('Completa nombre del banco y tipo de llave antes de guardar.')
      return
    }

    if (!kcvCombinado) {
      setError('Debes agregar ambos componentes para generar la llave.')
      return
    }

    setError('')
    setSaved(true)

    setLlavesGuardadas(prev => [
      {
        id: Date.now(),
        nombreBanco: nombreBanco.trim(),
        tipoLlave,
        kcvCombinado,
      },
      ...prev,
    ].slice(0, 5))

    setTimeout(() => setSaved(false), 2200)
    limpiarFormulario()
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: `radial-gradient(circle at 10% 10%, rgba(0,176,80,0.1), transparent 40%), linear-gradient(160deg, ${BANCO.bgMain} 0%, ${BANCO.bgMid} 55%, ${BANCO.bgEnd} 100%)`,
      }}
    >
      <AdminNavbar user={username} onLogout={onLogout} />
      <ServiceStatusBadge intervaloMs={10_000} />
      <div className="w-full h-1" style={{ background: `linear-gradient(90deg, ${BANCO.blue}, ${BANCO.green})` }} />

      <div className="flex-1 flex items-start justify-center px-6 py-10">
        <div
          className="w-full max-w-3xl rounded-2xl overflow-hidden"
          style={{
            background: BANCO.bgCard,
            border: `1px solid ${BANCO.cyanBorder}`,
            boxShadow: BANCO.cardShadow,
          }}
        >
          <div
            className="px-6 py-3 flex items-center gap-3"
            style={{ background: `linear-gradient(90deg, ${BANCO.blueDark}cc, ${BANCO.greenDark}88)` }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: BANCO.cyan, boxShadow: `0 0 8px ${BANCO.cyan}` }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: BANCO.cyan }}>
              Administracion de Llaves
            </span>
          </div>

          <div className="p-8" style={{ background: BANCO.bgPanel }}>
            <SectionTitle>Agregar Nueva Llave</SectionTitle>

            <div className="space-y-4">
              <div>
                <label className="block text-xs mb-1" style={{ color: BANCO.cyan }}>Etiquetas</label>
                <input
                  type="text"
                  value={nombreBanco}
                  onChange={e => setNombreBanco(e.target.value)}
                  placeholder="Nombre del banco"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: BANCO.inputBg, border: `1px solid ${BANCO.inputBorder}`, color: BANCO.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div>
                <select
                  value={tipoLlave}
                  onChange={e => setTipoLlave(e.target.value)}
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: BANCO.inputBg, border: `1px solid ${BANCO.inputBorder}`, color: BANCO.inputText, fontFamily: "'PT Sans', sans-serif" }}
                >
                  <option value="" style={{ background: BANCO.bgPanel, color: BANCO.optionText }}>Selecciona tipo de llave</option>
                  {TIPOS_LLAVE.map(tipo => (
                    <option key={tipo} value={tipo} style={{ background: BANCO.bgPanel, color: BANCO.optionText }}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-2" style={{ color: BANCO.textPrimary }}>Componentes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={componente1}
                      onChange={e => setComponente1(e.target.value.toUpperCase())}
                      placeholder="Componente 1"
                      className="w-full px-3 py-2 rounded text-sm outline-none"
                      style={{ background: BANCO.inputBg, border: `1px solid ${BANCO.inputBorder}`, color: BANCO.inputText, fontFamily: "'PT Sans', sans-serif" }}
                    />
                    <button
                      type="button"
                      onClick={() => setComponente1(generarComponenteAleatorio())}
                      className="w-full px-3 py-1.5 rounded-md text-xs font-semibold"
                      style={{ background: 'rgba(0,87,184,0.22)', border: `1px solid ${BANCO.cyanBorder}`, color: BANCO.textPrimary }}
                    >
                      Agregar Componente 1
                    </button>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={componente2}
                      onChange={e => setComponente2(e.target.value.toUpperCase())}
                      placeholder="Componente 2"
                      className="w-full px-3 py-2 rounded text-sm outline-none"
                      style={{ background: BANCO.inputBg, border: `1px solid ${BANCO.inputBorder}`, color: BANCO.inputText, fontFamily: "'PT Sans', sans-serif" }}
                    />
                    <button
                      type="button"
                      onClick={() => setComponente2(generarComponenteAleatorio())}
                      className="w-full px-3 py-1.5 rounded-md text-xs font-semibold"
                      style={{ background: 'rgba(0,87,184,0.22)', border: `1px solid ${BANCO.cyanBorder}`, color: BANCO.textPrimary }}
                    >
                      Agregar Componente 2
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <ActionBtn onClick={calcularKcv}>Calcular KCV Combinado</ActionBtn>
                <ActionBtn onClick={limpiarFormulario} variant="ghost">Limpiar</ActionBtn>
              </div>

              <div
                className="px-4 py-3 rounded-lg text-sm"
                style={{
                  background: BANCO.softCyanBg,
                  border: `1px solid ${BANCO.softCyanBorder}`,
                  color: BANCO.textPrimary,
                }}
              >
                <strong>KCV combinado:</strong> {mostrarKcv ? (kcvCombinado || '---') : 'Presiona Calcular KCV Combinado'}
              </div>

              {error && (
                <p className="text-xs" style={{ color: '#ff8a8a' }}>
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={guardarEnHsm}
                className="w-full py-3 rounded-xl font-bold text-sm tracking-wider transition-all duration-200 active:scale-95"
                style={{
                  background: saved ? `linear-gradient(135deg, ${BANCO.greenDark}, ${BANCO.green})` : `linear-gradient(135deg, ${BANCO.blueDark}, ${BANCO.blue})`,
                  border: `1px solid ${saved ? BANCO.green : BANCO.blue}`,
                  color: '#ffffff',
                  boxShadow: saved ? '0 0 20px rgba(0,176,80,0.35)' : '0 0 20px rgba(0,87,184,0.35)',
                  fontFamily: "'PT Sans', sans-serif",
                }}
              >
                {saved ? 'Guardado exitosamente' : 'Guardar'}
              </button>
            </div>
          </div>

          <div className="px-8 py-6" style={{ borderTop: `1px solid ${BANCO.cyanBorder}`, background: BANCO.softCyanBg }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: BANCO.textPrimary }}>
              Ultimas llaves creadas
            </h3>

            {llavesGuardadas.length === 0 ? (
              <p className="text-xs" style={{ color: BANCO.textMuted }}>
                Aun no hay llaves guardadas en esta sesion.
              </p>
            ) : (
              <div className="space-y-2">
                {llavesGuardadas.map(llave => (
                  <div
                    key={llave.id}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-3 py-2 rounded-md text-xs"
                    style={{ border: `1px solid ${BANCO.cyanBorder}`, background: BANCO.bgCard, color: BANCO.textPrimary }}
                  >
                    <span>Banco: {llave.nombreBanco}</span>
                    <span>Tipo: {llave.tipoLlave}</span>
                    <span>KCV: {llave.kcvCombinado}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-2xl font-bold text-center mb-6"
      style={{ color: 'var(--cca-text-primary)', fontFamily: "'PT Sans', sans-serif" }}
    >
      {children}
    </h2>
  )
}

type BtnVariant = 'default' | 'ghost'

function ActionBtn({
  children,
  onClick,
  variant = 'default',
}: {
  children: React.ReactNode
  onClick: () => void
  variant?: BtnVariant
}) {
  const styles: Record<BtnVariant, React.CSSProperties> = {
    default: {
      background: 'rgba(0,87,184,0.2)',
      border: '1px solid rgba(0,229,255,0.45)',
      color: 'var(--cca-text-primary)',
    },
    ghost: {
      background: 'var(--cca-ghost-bg)',
      border: '1px solid var(--cca-ghost-border)',
      color: 'var(--cca-ghost-text)',
    },
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 active:scale-95"
      style={{ ...styles[variant], fontFamily: "'PT Sans', sans-serif", letterSpacing: '0.03em' }}
    >
      {children}
    </button>
  )
}
