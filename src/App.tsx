import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CodigoPage from './pages/CodigoPage'
import CriptogramasPage from './pages/CriptogramasPage'
import DemoReactBasicoPage from './pages/DemoReactBasicoPage'
import LoginPage from './pages/LoginPage'
import NuevaLlavePage from './pages/NuevaLlavePage'

type ThemeMode = 'light' | 'dark'
type AuthState = {
  isLoggedIn: boolean
  isCodigoValidado: boolean
}

const THEME_STORAGE_KEY = 'cca-theme-mode'
const AUTH_STORAGE_KEY = 'cca-auth-state'

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light'
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  return savedTheme === 'dark' ? 'dark' : 'light'
}

const getInitialAuthState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { isLoggedIn: false, isCodigoValidado: false }
  }

  const savedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!savedAuth) {
    return { isLoggedIn: false, isCodigoValidado: false }
  }

  try {
    const parsedAuth = JSON.parse(savedAuth) as Partial<AuthState>
    return {
      isLoggedIn: Boolean(parsedAuth.isLoggedIn),
      isCodigoValidado: Boolean(parsedAuth.isCodigoValidado),
    }
  } catch {
    return { isLoggedIn: false, isCodigoValidado: false }
  }
}

function App() {
  const initialAuth = getInitialAuthState()
  const [isLoggedIn, setIsLoggedIn] = useState(initialAuth.isLoggedIn)
  const [isCodigoValidado, setIsCodigoValidado] = useState(initialAuth.isCodigoValidado)
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode)
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode)
  }, [themeMode])

  useEffect(() => {
    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ isLoggedIn, isCodigoValidado }),
    )
  }, [isLoggedIn, isCodigoValidado])

  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    setIsCodigoValidado(false)
  }

  const handleCodeSuccess = () => {
    setIsCodigoValidado(true)
  }

  const handleBackToLogin = () => {
    setIsLoggedIn(false)
    setIsCodigoValidado(false)
  }

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <BrowserRouter>
      <AppRoutes
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        isLoggedIn={isLoggedIn}
        isCodigoValidado={isCodigoValidado}
        onLoginSuccess={handleLoginSuccess}
        onCodeSuccess={handleCodeSuccess}
        onBackToLogin={handleBackToLogin}
      />

    </BrowserRouter>
  )
}

interface AppRoutesProps {
  themeMode: ThemeMode
  onToggleTheme: () => void
  isLoggedIn: boolean
  isCodigoValidado: boolean
  onLoginSuccess: () => void
  onCodeSuccess: () => void
  onBackToLogin: () => void
}

function AppRoutes({
  themeMode,
  onToggleTheme,
  isLoggedIn,
  isCodigoValidado,
  onLoginSuccess,
  onCodeSuccess,
  onBackToLogin,
}: AppRoutesProps) {
  const location = useLocation()
  const showThemeToggle = !['/login', '/codigo'].includes(location.pathname)

  return (
    <>
      {showThemeToggle && (
        <button
          type="button"
          onClick={onToggleTheme}
          className="fixed right-4 top-16 z-[60] px-3 py-1.5 rounded-md text-xs font-semibold shadow-md"
          style={{
            background: 'var(--cca-toggle-bg)',
            color: 'var(--cca-toggle-text)',
            border: '1px solid var(--cca-toggle-border)',
          }}
        >
          {themeMode === 'light' ? 'Modo oscuro' : 'Modo blanco'}
        </button>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={isLoggedIn ? (isCodigoValidado ? '/criptogramas' : '/codigo') : '/login'}
              replace
            />
          }
        />

        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={onLoginSuccess} />}
        />

        <Route
          path="/codigo"
          element={
            isLoggedIn ? (
              <CodigoPage
                onCodeSuccess={onCodeSuccess}
                onBackToLogin={onBackToLogin}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/criptogramas"
          element={
            isLoggedIn && isCodigoValidado ? (
              <CriptogramasPage onLogout={onBackToLogin} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/nuevas-llaves"
          element={
            isLoggedIn && isCodigoValidado ? (
              <NuevaLlavePage onLogout={onBackToLogin} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/demo-react-basico"
          element={
            isLoggedIn && isCodigoValidado ? (
              <DemoReactBasicoPage onLogout={onBackToLogin} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

export default App