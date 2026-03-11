interface AdminNavbarProps {
  user?: string
  onLogout?: () => void
}

export default function AdminNavbar({ user = 'icaro@cca.cl', onLogout }: AdminNavbarProps) {
  return (
    <nav
      style={{
        background: 'linear-gradient(90deg, #133e75 0%, #005cb8 40%, #007a3d 100%)',
        borderBottom: '2px solid rgba(0,229,255,0.3)',
      }}
      className="w-full px-6 py-2.5 flex flex-wrap items-center gap-3"
    >
      <div className="flex items-center gap-3">
        <div
          className="text-white font-black text-lg tracking-widest px-2 py-0.5 rounded"
          style={{ fontFamily: "'PT Sans', sans-serif", letterSpacing: '0.2em' }}
        >
          <span style={{ color: '#00e5ff' }}>CCA</span>
        </div>
        <div className="hidden sm:block h-5 w-px bg-white/30" />
      </div>

      <button
        className="hidden lg:block text-white font-semibold tracking-wide text-sm transition-colors hover:text-cyan-300"
        style={{ textShadow: '0 0 8px rgba(0,229,255,0.4)' }}
      >
        Portal Administración
      </button>

      <div className="ml-auto flex items-center gap-4 text-sm">
        <span className="hidden sm:block text-white/70 text-xs">
          Usuario: <span className="font-medium" style={{ color: '#00e5ff' }}>{user}</span>
        </span>
        <button className="hidden md:block text-white/70 hover:text-white underline underline-offset-2 transition-colors text-xs">
          Cambiar contraseña
        </button>
        <button
          onClick={onLogout}
          className="px-2.5 py-1 rounded-md text-red-100 hover:text-white bg-red-600/35 hover:bg-red-600/55 border border-red-300/40 transition-colors text-xs"
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  )
}