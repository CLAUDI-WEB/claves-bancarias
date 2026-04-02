import React from 'react'

interface TransportComponent1ModalProps {
  isOpen: boolean
  onClose: () => void
  user: string
  password: string
  onPasswordChange: (value: string) => void
  componentValue: string
  onComponentValueChange: (value: string) => void
  disabled?: boolean
  onSave: () => void
  generateKcv: (value: string) => string
}

// Modal específico para el Componente 1
const TransportComponent1Modal: React.FC<TransportComponent1ModalProps> = ({
  isOpen,
  onClose,
  user,
  password,
  onPasswordChange,
  componentValue,
  onComponentValueChange,
  disabled = false,
  onSave,
  generateKcv,
}) => {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'var(--cca-overlay-bg)' }}>
      <div className="w-full max-w-xl rounded-xl p-6" style={{ background: 'var(--cca-panel-bg)', border: '1px solid var(--cca-cyan-border)', boxShadow: '0 0 32px rgba(0,87,184,0.3)' }}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold" style={{ color: 'var(--cca-blue)' }}>Ingresar Componente de Transporte 1</h3>
          <button onClick={onClose} className="px-2 text-xl leading-none" style={{ color: 'var(--cca-text-muted)' }}>×</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <span className="mb-1 block text-xs" style={{ color: 'var(--cca-blue)' }}>Usuario</span>
            <label className="flex w-full items-center rounded px-3 py-2 text-sm" style={{ minHeight: '42px', background: 'var(--cca-input-bg)', border: '1px solid var(--cca-input-border)', color: 'var(--cca-input-text)', fontFamily: "'PT Sans', sans-serif" }}>
              {user}
            </label>
          </div>
          <div>
            <label className="mb-1 block text-xs" style={{ color: 'var(--cca-blue)' }}>Contraseña</label>
            <input type="password" value={password} onChange={e => onPasswordChange(e.target.value)} autoComplete="new-password" placeholder="Password" className="w-full px-3 py-2 rounded text-sm outline-none" style={{ background: 'var(--cca-input-bg)', border: '1px solid var(--cca-input-border)', color: 'var(--cca-input-text)', fontFamily: "'PT Sans', sans-serif" }} />
          </div>
          <div className="col-span-2">
            <label className="mb-1 block text-xs" style={{ color: 'var(--cca-blue)' }}>Componente 1</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                value={componentValue}
                maxLength={32}
                onChange={e => onComponentValueChange(e.target.value.slice(0, 32))}
                placeholder="Componente 1"
                className="w-full px-3 py-2 rounded text-sm outline-none pr-12"
                style={{ background: 'var(--cca-input-bg)', border: '1px solid var(--cca-input-border)', color: 'var(--cca-input-text)', fontFamily: "'PT Sans', sans-serif" }}
              />
              <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', fontSize: '0.85em', color: 'var(--cca-text-muted)' }}>{componentValue.length}/32</span>
            </div>
            {componentValue.trim().length === 32 && (
              <div className="mt-2 text-xs" style={{ color: 'var(--cca-cyan)' }}>
                KCV: {generateKcv(componentValue)}
              </div>
            )}
          </div>
        </div>
        <div className="mt-5 flex justify-center">
          <button onClick={onSave} disabled={disabled} className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: 'rgba(0,87,184,0.2)', border: '1px solid rgba(0,229,255,0.5)', color: '#2600ff', boxShadow: '0 0 8px rgba(0,87,184,0.3)' }}>
            Agregar Componente 1
          </button>
        </div>
      </div>
    </div>
  )
}

export default TransportComponent1Modal;
