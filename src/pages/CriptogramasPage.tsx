import { useMemo, useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'
import CriptogramaClearButton from '../components/CriptogramaClearButton'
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

interface Cryptogram {
  id: number
  keyName: string
  transportCryptogram: string
  bankName: string
  keyType: string
  validated: boolean
}

interface TransportComponent {
  label: string
  value: string
  kcv: string
  user?: string
  password?: string
}

interface CriptogramasPageProps {
  username: string
  onLogout: () => void
}

const COMPONENT_1_LABEL = 'Componente de Transporte 1'
const COMPONENT_2_LABEL = 'Componente de Transporte 2'

function generateComponentKcvMock(component: string) {
  const base = component.trim().toUpperCase()
  if (!base) return ''

  let hash = 0
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 33 + base.charCodeAt(i)) >>> 0
  }

  return hash.toString(16).toUpperCase().padStart(8, '0').slice(0, 6)
}

function generateCombinedKcvMock(component1: string, component2: string) {
  const base = `${component1.trim().toUpperCase()}|${component2.trim().toUpperCase()}`
  let hash = 0

  for (let i = 0; i < base.length; i += 1) {
    hash = (hash * 31 + base.charCodeAt(i)) >>> 0
  }

  const hex = hash.toString(16).toUpperCase().padStart(12, '0')
  return `${hex.slice(0, 4)} ${hex.slice(4, 8)} ${hex.slice(8, 12)} MOCK`
}

export default function CriptogramasPage({ username, onLogout }: CriptogramasPageProps) {
  const [cryptograms, setCryptograms] = useState<Cryptogram[]>([])
  const [components,  setComponents]  = useState<TransportComponent[]>([])
  const [saved,        setSaved]        = useState(false)

  const [isComp1ModalOpen, setIsComp1ModalOpen] = useState(false)// modal 1
  const [modalUser1, setModalUser1] = useState('')
  const [modalPass1, setModalPass1] = useState('')
  const [modalComp1, setModalComp1] = useState('')
  const [isComp2ModalOpen, setIsComp2ModalOpen] = useState(false) // modal 2
  const [modalUser2, setModalUser2] = useState('')
  const [modalPass2, setModalPass2] = useState('')
  const [modalComp2, setModalComp2] = useState('')

  const combinedKcv = useMemo(() => {
    const component1 = components.find(c => c.label === COMPONENT_1_LABEL)?.value.trim() ?? ''
    const component2 = components.find(c => c.label === COMPONENT_2_LABEL)?.value.trim() ?? ''

    if (!component1 || !component2) {
      return ''
    }

    return generateCombinedKcvMock(component1, component2)
  }, [components])

  const isComp2UserRepeated =
    modalUser2.trim().length > 0 &&
    modalUser2.trim().toLowerCase() === username.trim().toLowerCase()

  const addCryptogram = () =>
    setCryptograms(p => [...p, {
      id: Date.now(),
      keyName: '',
      transportCryptogram: '',
      bankName: '',
      keyType: '',
      validated: false,
    }])

  const updateCryptogram = (id: number, changes: Partial<Cryptogram>) => {
    setCryptograms(prev => prev.map(c => (c.id === id ? { ...c, ...changes } : c)))
  }

  const removeCryptogram = (id: number) => {
    setCryptograms(prev => prev.filter(c => c.id !== id))
  }

  const openComp1Modal = () => {
    setModalUser1(username)
    setModalPass1('')
    setModalComp1('')
    setIsComp1ModalOpen(true)
  }

  const openComp2Modal = () => {
    setModalUser2('')
    setModalPass2('')
    setModalComp2('')
    setIsComp2ModalOpen(true)
  }

  const saveTransportComponent1 = () => {
    const componentValue = modalComp1.trim()
    if (!componentValue) return
    const kcv = generateComponentKcvMock(componentValue)

    setComponents(prev => {
      const index = prev.findIndex(c => c.label === COMPONENT_1_LABEL)
      if (index === -1) {
        return [...prev, {
          label: COMPONENT_1_LABEL,
          value: componentValue,
          kcv,
          user: modalUser1.trim(),
          password: modalPass1,
        }]
      }

      const next = [...prev]
      next[index] = {
        ...next[index],
        value: componentValue,
        kcv,
        user: modalUser1.trim(),
        password: modalPass1,
      }
      return next
    })

    setIsComp1ModalOpen(false)
  }

  const saveTransportComponent2 = () => {
    const componentValue = modalComp2.trim()
    if (!componentValue) return
    if (isComp2UserRepeated) return
    const kcv = generateComponentKcvMock(componentValue)

    setComponents(prev => {
      const index = prev.findIndex(c => c.label === COMPONENT_2_LABEL)
      if (index === -1) {
        return [...prev, {
          label: COMPONENT_2_LABEL,
          value: componentValue,
          kcv,
          user: modalUser2.trim(),
          password: modalPass2,
        }]
      }

      const next = [...prev]
      next[index] = {
        ...next[index],
        value: componentValue,
        kcv,
        user: modalUser2.trim(),
        password: modalPass2,
      }
      return next
    })

    setIsComp2ModalOpen(false)
  }

  const clearTransportComponent = (label: string) => {
    setComponents(prev => prev.filter(component => component.label !== label))
  }

  const reset = () => { setComponents([]) }

  const saveHsm = () => { setSaved(true); setTimeout(() => setSaved(false), 2200) }

  // Detectar si ya existe cada componente
  const hasComponent1 = components.some(c => c.label === COMPONENT_1_LABEL);
  const hasComponent2 = components.some(c => c.label === COMPONENT_2_LABEL);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: `linear-gradient(160deg, ${CCA.bgMain} 0%, ${CCA.bgMid} 60%, ${CCA.bgEnd} 100%)` }}
    >
      <AdminNavbar user={username} onLogout={onLogout} />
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
            className="px-6 py-3 flex items-center justify-between gap-3"
            style={{ background: `linear-gradient(90deg, ${CCA.blueDark}cc, ${CCA.greenDark}88)` }}
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ background: CCA.cyan, boxShadow: `0 0 8px ${CCA.cyan}` }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: CCA.cyan }}>
                Módulo de Seguridad · HSM
              </span>
            </div>
            <CyanBtn onClick={reset} variant="ghost">Reiniciar</CyanBtn>
          </div>

          <div className="flex flex-col">

            {combinedKcv && (
              <div
                className="order-2 p-8"
                style={{ borderTop: `1px solid ${CCA.cyanBorder}` }}
              >
                <SectionTitle>Criptogramas</SectionTitle>
                <div className="space-y-5 mb-6">
                  {cryptograms.length === 0 && (
                    <div className="text-center py-8 rounded-lg text-sm" style={{ color: CCA.textMuted, border: `1px dashed ${CCA.dashedBorder}` }}>
                      Sin criptogramas agregados
                    </div>
                  )}
                  {cryptograms.map((c, i) => (
                    <div key={c.id} className="space-y-2.5 rounded-lg p-3" style={{ border: `1px solid ${CCA.softCyanBorder}` }}>
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-xs mb-1 block" style={{ color: CCA.blue }}>criptograma {i + 1}</label>
                        <CyanBtn onClick={() => removeCryptogram(c.id)} variant="ghost">
                          Eliminar criptograma
                        </CyanBtn>
                      </div>
                      <input
                        type="text"
                        value={c.keyName}
                        onChange={e => updateCryptogram(c.id, { keyName: e.target.value })}
                        placeholder="Nombre de la llave"
                        className="w-full px-3 py-2 rounded text-sm outline-none"
                        style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                      />

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={c.transportCryptogram}
                          onChange={e => updateCryptogram(c.id, { transportCryptogram: e.target.value })}
                          placeholder="Criptograma de transporte"
                          className="flex-1 px-3 py-2 rounded text-sm outline-none"
                          style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                        />

                      </div>

                      <label className="text-xs mb-1 block" style={{ color: CCA.blue }}>Etiquetas criptograma {i + 1}</label>
                      <input
                        type="text"
                        value={c.bankName}
                        onChange={e => updateCryptogram(c.id, { bankName: e.target.value })}
                        placeholder="Nombre de banco"
                        className="w-full px-3 py-2 rounded text-sm outline-none"
                        style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                      />

                      <select
                        value={c.keyType}
                        onChange={e => updateCryptogram(c.id, { keyType: e.target.value })}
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
                  <CyanBtn onClick={addCryptogram}>+ Agregar Nuevo Criptograma</CyanBtn>
                </div>
              </div>
            )}

            <div className="order-1 p-8">
              <SectionTitle>Llave de Transporte</SectionTitle>
      
              {/* Botones lado a lado */}
              <div className="flex gap-3 mb-3">
                <div className="flex-1 flex flex-col gap-2">
                  <CyanBtn onClick={openComp1Modal}>
                    {hasComponent1 ? 'Reingresar Componente 1' : '+ Agregar Componente de Transporte 1'}
                  </CyanBtn>
                  {hasComponent1 && (
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-xs" style={{ color: CCA.textMuted }}>KCV:</span>
                      <input readOnly value={components.find(c => c.label === COMPONENT_1_LABEL)!.kcv} className="w-28 px-2 py-1 rounded text-xs outline-none"
                        style={{ background: CCA.softCyanBg, border: `1px solid ${CCA.softCyanBorder}`, color: CCA.cyan, fontFamily: "'PT Sans', sans-serif" }} />
                      {/* <CriptogramaClearButton onClick={() => clearTransportComponent(COMPONENT_1_LABEL)}>
                        Limpiar
                      </CriptogramaClearButton> */}
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <CyanBtn onClick={openComp2Modal}>
                    {hasComponent2 ? 'Ingresar Componente 2' : '+ Agregar Componente de Transporte 2'}
                  </CyanBtn>
                  {hasComponent2 && (
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-xs" style={{ color: CCA.textMuted }}>KCV:</span>
                      <input readOnly value={components.find(c => c.label === COMPONENT_2_LABEL)!.kcv} className="w-28 px-2 py-1 rounded text-xs outline-none"
                        style={{ background: CCA.softCyanBg, border: `1px solid ${CCA.softCyanBorder}`, color: CCA.cyan, fontFamily: "'PT Sans', sans-serif" }} />
                      {/* <CriptogramaClearButton onClick={() => clearTransportComponent(COMPONENT_2_LABEL)}>
                        Limpiar
                      </CriptogramaClearButton> */}
                    </div>
                  )}
                </div>
              </div>
              {combinedKcv && (
                <div className="mt-3 flex items-center gap-3 px-4 py-2.5 rounded-lg"
                  style={{ background: 'rgba(0,176,80,0.1)', border: '1px solid rgba(0,176,80,0.3)' }}>
                  <span className="text-xs" style={{ color: CCA.green }}>KCV combinado</span>
                  <span className="font-bold tracking-widest" style={{ color: '#4dffb0', fontFamily: "'PT Sans', sans-serif", fontSize: '0.85rem' }}>
                    {combinedKcv}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="px-8 py-6 flex justify-center" style={{ borderTop: `1px solid ${CCA.cyanBorder}`, background: CCA.softCyanBg }}>
            <button
              onClick={saveHsm}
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

      {isComp1ModalOpen && (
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
                onClick={() => setIsComp1ModalOpen(false)}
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
                  value={modalUser1}
                  readOnly
                  placeholder="Usuario Componente 1"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Contraseña</label>
                <input
                  type="password"
                  value={modalPass1}
                  onChange={e => setModalPass1(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Password"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Componente 1</label>
                <input
                  type="text"
                  value={modalComp1}
                  onChange={e => setModalComp1(e.target.value)}
                  placeholder="Componente 1"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
                {/* Mostrar KCV calculado en tiempo real */}
                {modalComp1.trim() && (
                  <div className="mt-2 text-xs" style={{ color: CCA.cyan }}>
                    KCV: {generateComponentKcvMock(modalComp1)}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <CyanBtn onClick={saveTransportComponent1} disabled={!modalComp1.trim() || !modalPass1.trim()}>
                Agregar Componente 1
              </CyanBtn>
            </div>
          </div>
        </div>
      )}

      {isComp2ModalOpen && (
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
                onClick={() => setIsComp2ModalOpen(false)}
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
                  value={modalUser2}
                  onChange={e => setModalUser2(e.target.value)}
                  autoComplete="off"
                  placeholder="Usuario Componente 2"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
                {isComp2UserRepeated && (
                  <p className="mt-1 text-[11px]" style={{ color: '#ff8a8a' }}>
                    El usuario del Componente 2 debe ser distinto al del Componente 1.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Contraseña</label>
                <input
                  type="password"
                  value={modalPass2}
                  onChange={e => setModalPass2(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Password"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
              </div>

              <div className="col-span-2">
                <label className="mb-1 block text-xs" style={{ color: CCA.blue }}>Componente 2</label>
                <input
                  type="text"
                  value={modalComp2}
                  onChange={e => setModalComp2(e.target.value)}
                  placeholder="Componente 2"
                  className="w-full px-3 py-2 rounded text-sm outline-none"
                  style={{ background: CCA.inputBg, border: `1px solid ${CCA.inputBorder}`, color: CCA.inputText, fontFamily: "'PT Sans', sans-serif" }}
                />
                {/* Mostrar KCV calculado en tiempo real */}
                {modalComp2.trim() && (
                  <div className="mt-2 text-xs" style={{ color: CCA.cyan }}>
                    KCV: {generateComponentKcvMock(modalComp2)}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-center">
              <CyanBtn onClick={saveTransportComponent2} disabled={!modalComp2.trim() || !modalUser2.trim() || !modalPass2.trim() || isComp2UserRepeated}>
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