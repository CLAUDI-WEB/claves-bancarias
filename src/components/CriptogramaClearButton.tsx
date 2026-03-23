import type { CSSProperties } from 'react'

interface CriptogramaClearButtonProps {
  onClick: () => void
  disabled?: boolean
  children: React.ReactNode
}

const buttonStyle: CSSProperties = {
  background: 'var(--cca-ghost-bg)',
  border: '1px solid var(--cca-ghost-border)',
  color: 'var(--cca-ghost-text)',
  fontFamily: "'PT Sans', sans-serif",
  fontSize: '0.75rem',
  letterSpacing: '0.03em',
}

export default function CriptogramaClearButton({ onClick, disabled = false, children }: CriptogramaClearButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="px-3 py-1.5 rounded-lg font-medium transition-all duration-150 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
      style={buttonStyle}
    >
      {children}
    </button>
  )
}