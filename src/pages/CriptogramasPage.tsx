import { useMemo, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import ServiceStatusBadge from '../components/ServiceStatusBadge'
const CCA = {
  blue:       '#0419d1',
  blueDark:   '#003d8f',
  green:      '#00B050',
  greenDark:  '#007a3d',
  cyan:       '#00e5ff',
  cyanBorder: 'var(--cca-cyan-border)',
  bgMain:     'var(--cca-page-bg)',
  bgMid:      'var(--cca-page-bg-mid)',
  bgEnd:      'var(--cca-page-bg-end)',
  bgCard:     'var(--cca-card-bg)',
  bgPanel:    'var(--cca-panel-bg)',
  textMuted:  'var(--cca-text-muted)',
  textPrimary:'var(--cca-text-primary)',
  inputBg:    'var(--cca-input-bg)',
  inputBorder:'var(--cca-input-border)',
  inputText:  'var(--cca-input-text)',
  optionText: 'var(--cca-option-text)',
  cardShadow: 'var(--cca-card-shadow)',
  dashedBorder: 'var(--cca-dashed-border)',
  softCyanBg: 'var(--cca-soft-cyan-bg)',
  softCyanBorder: 'var(--cca-soft-cyan-border)',
  softCyanStrong: 'var(--cca-soft-cyan-strong)',
  ghostBg: 'var(--cca-ghost-bg)',
  ghostBorder: 'var(--cca-ghost-border)',
  ghostText: 'var(--cca-ghost-text)',
  overlayBg: 'var(--cca-overlay-bg)',
}

interface Criptograma {
  id: number
  nombreLlave: string
  criptogramaTransporte: string
  nombreBanco: string
  tipoLlave: string
  validado: boolean
}

interface ComponenteTransporte {
  label: string
  value: string
  kcv: string
  usuario?: string
  contrasena?: string
}

interface CriptogramasPageProps {
  onLogout: () => void
}

const COMPONENTE_1_LABEL = 'Componente de Transporte 1'
const COMPONENTE_2_LABEL = 'Componente de Transporte 2'

function generarKcvComponenteMock(componente: string) {
  const base = componente.trim().toUpperCase()
  if (!base) return ''

  let hash = 0
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 33 + base.charCodeAt(i)) >>> 0
  }

  return hash.toString(16).toUpperCase().padStart(8, '0').slice(0, 6)
}

function generarKcvCombinadoMock(componente1: string, componente2: string) {
  const base = `${componente1.trim().toUpperCase()}|${componente2.trim().toUpperCase()}`
  let hash = 0

  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) >>> 0
  }

  const hex = hash.toString(16).toUpperCase().padStart(12, '0')
  return `${hex.slice(0, 4)} ${hex.slice(4, 8)} ${hex.slice(8, 12)} MOCK`
}

export default function CriptogramasPage({ onLogout }: CriptogramasPageProps) {
  const [criptogramas, setCriptogramas] = useState<Criptograma[]>([])
  const [componentes,  setComponentes]  = useState<ComponenteTransporte[]>([])
  const [saved,        setSaved]        = useState(false)

  const [modalComponente1Open, setModalComponente1Open] = useState(false)// lo uso para controlar la apertura del modal 1
  const [modalUsuario, setModalUsuario] = useState('')
  const [modalContrasena, setModalContrasena] = useState('')
  const [modalComponente1, setModalComponente1] = useState('')
  const [modalComponente2Open, setModalComponente2Open] = useState(false) // lo uso para controlar la apertura del modal 2
  const [modalUsuario2, setModalUsuario2] = useState('')
  const [modalContrasena2, setModalContrasena2] = useState('')
  const [modalComponente2, setModalComponente2] = useState('')

  const kcvCombinado = useMemo(() => {
    const componente1 = componentes.find(c => c.label === COMPONENTE_1_LABEL)?.value.trim() ?? ''
    const componente2 = componentes.find(c => c.label === COMPONENTE_2_LABEL)?.value.trim() ?? ''

    if (!componente1 || !componente2) {
      return ''
    }

    return generarKcvCombinadoMock(componente1, componente2)
  }, [componentes])

  const componentesBloqueados = Boolean(kcvCombinado)

  const agregarCriptograma = () =>
    setCriptogramas(p => [...p, {
      id: Date.now(),
      nombreLlave: '',
      criptogramaTransporte: '',
      nombreBanco: '',
      tipoLlave: '',
      validado: false,
    }])

  const actualizarCriptograma = (id: number, cambios: Partial<Criptograma>) => {
    setCriptogramas(prev => prev.map(c => (c.id === id ? { ...c, ...cambios } : c)))
  }

  const eliminarCriptograma = (id: number) => {
    setCriptogramas(prev => prev.filter(c => c.id !== id))
  }

  const abrirModalComponente1 = () => {
    setModalUsuario('')
    setModalContrasena('')
    setModalComponente1('')
    setModalComponente1Open(true)
  }

  const abrirModalComponente2 = () => {
    setModalUsuario2('')
    setModalContrasena2('')
    setModalComponente2('')
    setModalComponente2Open(true)
  }

  const guardarComponenteTransporte1 = () => {
    const valorComponente = modalComponente1.trim()
    if (!valorComponente) return
    const kcv = generarKcvComponenteMock(valorComponente)

    setComponentes(prev => {
      const index = prev.findIndex(c => c.label === COMPONENTE_1_LABEL)
      if (index === -1) {
        return [...prev, {
          label: COMPONENTE_1_LABEL,
          value: valorComponente,
          kcv,
          usuario: modalUsuario.trim(),
          contrasena: modalContrasena,
        }]
      }

      const next = [...prev]
      next[index] = {
        ...next[index],
        value: valorComponente,
        kcv,
        usuario: modalUsuario.trim(),
        contrasena: modalContrasena,
      }
      return next
    })

    setModalComponente1Open(false)
  }

  const guardarComponenteTransporte2 = () => {
    const valorComponente = modalComponente2.trim()
    if (!valorComponente) return
    const kcv = generarKcvComponenteMock(valorComponente)

    setComponentes(prev => {
      const index = prev.findIndex(c => c.label === COMPONENTE_2_LABEL)
      if (index === -1) {
        return [...prev, {
          label: COMPONENTE_2_LABEL,
          value: valorComponente,
          kcv,
          usuario: modalUsuario2.trim(),
          contrasena: modalContrasena2,
        }]
      }

      const next = [...prev]
      next[index] = {
        ...next[index],
        value: valorComponente,
        kcv,
        usuario: modalUsuario2.trim(),
        contrasena: modalContrasena2,
      }
      return next
    })

    setModalComponente2Open(false)
  }

  const limpiar = () => { setComponentes([]) }

  const guardarHSM = () => { setSaved(true); setTimeout(() => setSaved(false), 2200) }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: `linear-gradient(160deg, ${CCA.bgMain} 0%, ${CCA.bgMid} 60%, ${CCA.bgEnd} 100%)` }}
    >
      <AdminNavbar onLogout={onLogout} />
      <ServiceStatusBadge intervaloMs={10_000} />
      <div className="w-full h-1" style={{ background: `linear-gradient(90deg, ${CCA.blue}, ${CCA.green})` }} />

      <div className="flex-1 flex items-start justify-center px-6 py-10">
        <div
          className="relative w-full max-w-[980px] rounded-2xl overflow-hidden"
          style={{
            background: CCA.bgCard,
            border: `1px solid ${CCA.cyanBorder}`,
            boxShadow: CCA.cardShadow,
          }}
        >
          <div
            className="px-6 py-3 flex items-center gap-3"
            style={{ background: `linear-gradient(90deg, ${CCA.blueDark}cc, ${CCA.greenDark}88)` }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: CCA.cyan, boxShadow: `0 0 8px ${CCA.cyan}` }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: CCA.cyan }}>
              Módulo de Seguridad · HSM
            </span>
          </div>

          <div className="flex flex-col">

            {kcvCombinado && (
              <div
                className="order-2 p-8"
                style={{ borderTop: `1px solid ${CCA.cyanBorder}` }}
              >
                <SectionTitle>Criptogramas</SectionTitle>
                <div className="space-y-5 mb-6">
                  {criptogramas.length === 0 && (
                    <div className="text-center py-8 rounded-lg text-sm" style={{ color: CCA.textMuted, border: `1px dashed ${CCA.dashedBorder}` }}>
                      Sin criptogramas agregados
                    </div>
                  )}
                  {criptogramas.map((c, i) => (
                    <div key={c.id} className="space-y-2.5 rounded-lg p-3" style={{ border: `1px solid ${CCA.softCyanBorder}` }}>
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-xs mb-1 block" style={{ color: CCA.blue }}>criptograma {i + 1}</label>
                        <CyanBtn onClick={() => eliminarCriptograma(c.id)} variant="ghost">
                          Eliminar criptograma
                        </CyanBtn>
                      </div>
                      <input
                        type="text"
                        value={c.nombreLlave}
                        onChange={e => actualizarCriptograma(c.id, { nombreLlave: e.target.value })}
                        placeholder="Nombre de la llave"
                        className="w-full px-3 py-2 rounded text-sm outline-none"
                        style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                      />

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={c.criptogramaTransporte}
                          onChange={e => actualizarCriptograma(c.id, { criptogramaTransporte: e.target.value })}
                          placeholder="Criptograma de transporte"
                          className="flex-1 px-3 py-2 rounded text-sm outline-none"
                          style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                        />
                        {/* <button
                          onClick={() => actualizarCriptograma(c.id, { validado: !c.validado })}
                          className="h-8 w-8 rounded text-xs font-bold"
                          style={{
                            background: c.validado ? 'rgba(0,229,255,0.95)' : 'rgba(0,229,255,0.15)',
                            color: c.validado ? '#04203a' : CCA.cyan,
                            border: `1px solid ${CCA.softCyanStrong}`,
                            boxShadow: c.validado ? '0 0 10px rgba(0,229,255,0.35)' : 'none',
                          }}
                        >
                          ✓
                        </button> */}
                      </div>

                      <label className="text-xs mb-1 block" style={{ color: CCA.blue }}>Etiquetas criptograma {i + 1}</label>
                      <input
                        type="text"
                        value={c.nombreBanco}
                        onChange={e => actualizarCriptograma(c.id, { nombreBanco: e.target.value })}
                        placeholder="Nombre de banco"
                        className="w-full px-3 py-2 rounded text-sm outline-none"
                        style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                      />

                      <select
                        value={c.tipoLlave}
                        onChange={e => actualizarCriptograma(c.id, { tipoLlave: e.target.value })}
                        className="w-full px-3 py-2 rounded text-sm outline-none"
                        style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                      >
                        <option value="" style={{ background: CCA.bgPanel, color: CCA.optionText }}>Selecciona tipo de llave</option>
                        <option value="TMK" style={{ background: CCA.bgPanel, color: CCA.optionText }}>TMK</option>
                        <option value="ZMK" style={{ background: CCA.bgPanel, color: CCA.optionText }}>ZMK</option>
                        <option value="TPK" style={{ background: CCA.bgPanel, color: CCA.optionText }}>TPK</option>
                        <option value="PVK" style={{ background: CCA.bgPanel, color: CCA.optionText }}>PVK</option>
                      </select>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <CyanBtn onClick={agregarCriptograma}>+ Agregar Nuevo Criptograma</CyanBtn>
                </div>
              </div>
            )}

            <div className="order-1 p-8">
              <SectionTitle>Llave de Transporte</SectionTitle>
      
              <div className="flex flex-col gap-2 mb-6">
                <CyanBtn onClick={abrirModalComponente1} disabled={componentesBloqueados}>+ Agregar Componente de Transporte 1</CyanBtn>
                <CyanBtn onClick={abrirModalComponente2} disabled={componentesBloqueados}>+ Agregar Componente de Transporte 2</CyanBtn>
                <div className="flex gap-2 mt-1">
                  <CyanBtn onClick={limpiar} variant="ghost">Limpiar</CyanBtn>
                </div>
              </div>
              <div className="space-y-4">
                {componentes.map((comp, i) => (
                  <div key={i}>
                    <label className="text-xs mb-1 block" style={{ color: CCA.blue }}>{comp.label}</label>
                    <div className="flex items-center gap-2">
                      <div className="w-1/2 min-w-[260px]">
                        <HexInput
                          value={comp.value}
                          onChange={val => setComponentes(p => p.map((c, idx) => idx === i ? { ...c, value: val, kcv: generarKcvComponenteMock(val) } : c))}
                          placeholder="Valor del componente..."
                          readOnly={componentesBloqueados}
                        />
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs" style={{ color: CCA.textMuted }}>KCV:</span>
                        <input readOnly value={comp.kcv || (comp.value ? generarKcvComponenteMock(comp.value) : '—')} className="w-28 px-2 py-1 rounded text-xs outline-none"
                          style={{ background: CCA.softCyanBg, border: `1px solid ${CCA.softCyanBorder}`, color: CCA.cyan, fontFamily: "'PT Sans', sans-serif" }} />
                      </div>
                    </div>
                  </div>
                ))}
                {kcvCombinado && (
                  <div className="mt-3 flex items-center gap-3 px-4 py-2.5 rounded-lg"
                    style={{ background: 'rgba(0,176,80,0.1)', border: '1px solid rgba(0,176,80,0.3)' }}>
                    <span className="text-xs" style={{ color: CCA.green }}>KCV combinado</span>
                    <span className="font-bold tracking-widest" style={{ color: '#4dffb0', fontFamily: "'PT Sans', sans-serif", fontSize: '0.85rem' }}>
                      {kcvCombinado}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="px-8 py-6 flex justify-center" style={{ borderTop: `1px solid ${CCA.cyanBorder}`, background: CCA.softCyanBg }}>
            <button
              onClick={guardarHSM}
              className="w-full max-w-md py-4 rounded-xl font-bold text-base tracking-widest transition-all duration-200 active:scale-95"
              style={{
                background: saved ? `linear-gradient(135deg, ${CCA.greenDark}, ${CCA.green})` : `linear-gradient(135deg, ${CCA.blueDark}, ${CCA.blue})`,
                border: `1px solid ${saved ? CCA.green : CCA.blue}`,
                color: '#ffffff',
                boxShadow: saved ? `0 0 24px rgba(0,176,80,0.4)` : `0 0 24px rgba(0,87,184,0.5)`,
                fontFamily: "'PT Sans', sans-serif",
                letterSpacing: '0.15em',
              }}
            >
              {saved ? '✓  Guardado exitosamente' : 'Guardar'}
            </button>
          </div>
        </div>
      </div>

      {modalComponente1Open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: CCA.overlayBg }}
        >
          <div
            className="w-full max-w-xl rounded-xl p-6"
            style={{
              background: CCA.bgPanel,
              border: `1px solid ${CCA.cyanBorder}`,
              boxShadow: '0 0 32px rgba(0,87,184,0.3)',
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold" style={{ color: CCA.blue }}>
                Ingresar Componente de Transporte 1
              </h3>
              <button
                onClick={() => setModalComponente1Open(false)}
                className="px-2 text-xl leading-none"
                style={{ color: CCA.textMuted }}
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Usuario</label>
                <input 
                  type="text"
                  value={modalUsuario}
                  onChange={e => setModalUsuario(e.target.value)}
                  placeholder="Usuario Componente 1"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Contraseña</label>
                <input
                  type="password"
                  value={modalContrasena}
                  onChange={e => setModalContrasena(e.target.value)}
                  placeholder="Password"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Componente 1</label>
                <input
                  type="text"
                  value={modalComponente1}
                  onChange={e => setModalComponente1(e.target.value)}
                  placeholder="Componente 1"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <CyanBtn onClick={guardarComponenteTransporte1} disabled={!modalComponente1.trim()}>
                Agregar Componente 1
              </CyanBtn>
            </div>
          </div>
        </div>
      )}

      {modalComponente2Open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: CCA.overlayBg }}
        >
          <div
            className="w-full max-w-xl rounded-xl p-6"
            style={{
              background: CCA.bgPanel,
              border: `1px solid ${CCA.cyanBorder}`,
              boxShadow: '0 0 32px rgba(0,87,184,0.3)',
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold" style={{ color: CCA.blue }}>
                Ingresar Componente de Transporte 2
              </h3>
              <button
                onClick={() => setModalComponente2Open(false)}
                className="px-2 text-xl leading-none"
                style={{ color: CCA.textMuted }}
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Usuario</label>
                <input
                  type="text"
                  value={modalUsuario2}
                  onChange={e => setModalUsuario2(e.target.value)}
                  placeholder="Usuario Componente 2"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Contraseña</label>
                <input
                  type="password"
                  value={modalContrasena2}
                  onChange={e => setModalContrasena2(e.target.value)}
                  placeholder="Password"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Componente 2</label>
                <input
                  type="text"
                  value={modalComponente2}
                  onChange={e => setModalComponente2(e.target.value)}
                  placeholder="Componente 2"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <CyanBtn onClick={guardarComponenteTransporte2} disabled={!modalComponente2.trim()}>
                Agregar Componente 2
              </CyanBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-bold text-center mb-5 pb-3"
      style={{ color: 'var(--cca-text-primary)', borderBottom: '1px solid var(--cca-input-border)', fontFamily: "'PT Sans', sans-serif", letterSpacing: '0.05em' }}>
      {children}
    </h2>
  )
}

function HexInput({ value, onChange, placeholder, readOnly = false }: { 
  value: string; onChange: (v: string) => void; placeholder?: string; readOnly?: boolean }) {
  return (
    <input type="text" value={value} onChange={e => !readOnly && onChange(e.target.value)} placeholder={placeholder} readOnly={readOnly}
      className={`w-full px-3 py-2 rounded-lg text-sm outline-none transition-all ${readOnly ? 'cursor-not-allowed' : ''}`}
      style={{ background: 'var(--cca-input-bg)', border: '1px solid var(--cca-input-border)', color: 'var(--cca-input-text)', fontFamily: "'PT Sans', sans-serif" }}
      onFocus={e => (e.target.style.borderColor = 'var(--cca-input-focus-border)')}
      onBlur={e => (e.target.style.borderColor = 'var(--cca-input-border)')}
    />
  )
}

type BtnVariant = 'default' | 'ghost' | 'green'

function CyanBtn({ children, onClick, disabled = false, variant = 'default' }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; variant?: BtnVariant }) {
  const styles: Record<BtnVariant, React.CSSProperties> = {
    default: { background: 'rgba(0,87,184,0.2)', border: '1px solid rgba(0,229,255,0.5)', color: '#2600ff', boxShadow: '0 0 8px rgba(0,87,184,0.3)' },
    ghost:   { background: 'var(--cca-ghost-bg)', border: '1px solid var(--cca-ghost-border)', color: 'var(--cca-ghost-text)' },
    green:   { background: 'rgba(0,176,80,0.15)', border: '1px solid rgba(0,176,80,0.5)', color: '#4dffb0', boxShadow: '0 0 8px rgba(0,176,80,0.2)' },
  }
  return (
    <button onClick={onClick} disabled={disabled}
      className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
      style={{ ...styles[variant], fontFamily: "'PT Sans', sans-serif", fontSize: '0.75rem', letterSpacing: '0.03em' }}>
      {children}
    </button>
  )
}