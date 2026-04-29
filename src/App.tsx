import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CriptogramasPage from './pages/CriptogramasPage'
import LoginPage from './pages/LoginPage'
import CodigoPage from './pages/CodigoPage'
import NuevaLlavePage from './pages/NuevaLlavePage'

type ThemeMode = 'light' | 'dark'
type AuthState = {
  isLoggedIn: boolean
  isCodigoValidado: boolean
  username: string
}

const THEME_STORAGE_KEY = 'banco-theme-mode'
const AUTH_STORAGE_KEY = 'banco-auth-state'

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light'
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  return savedTheme === 'dark' ? 'dark' : 'light'
}

const getInitialAuthState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { isLoggedIn: false, isCodigoValidado: false, username: '' }
  }

  const savedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!savedAuth) {
    return { isLoggedIn: false, isCodigoValidado: false, username: '' }
  }

  try {
    const parsedAuth = JSON.parse(savedAuth) as Partial<AuthState>
    return {
      isLoggedIn: Boolean(parsedAuth.isLoggedIn),
      isCodigoValidado: Boolean(parsedAuth.isCodigoValidado),
      username: typeof parsedAuth.username === 'string' ? parsedAuth.username : '',
    }
  } catch {
    return { isLoggedIn: false, isCodigoValidado: false, username: '' }
  }
}

function App() {
  const initialAuth = getInitialAuthState()
  const [isLoggedIn, setIsLoggedIn] = useState(initialAuth.isLoggedIn)
  const [isCodigoValidado, setIsCodigoValidado] = useState(initialAuth.isCodigoValidado)
  const [currentUsername, setCurrentUsername] = useState(initialAuth.username)
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode)
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode)
  }, [themeMode])

  useEffect(() => {
    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        isLoggedIn,
        isCodigoValidado,
        username: currentUsername,
      }),
    )
  }, [isLoggedIn, isCodigoValidado, currentUsername])

  const handleLoginSuccess = (username: string) => {
    const normalizedUsername = username.trim()

    setIsLoggedIn(true)
    setIsCodigoValidado(false)
    setCurrentUsername(normalizedUsername)
  }



  const handleBackToLogin = () => {
    setIsLoggedIn(false)
    setIsCodigoValidado(false)
    setCurrentUsername('')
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
        onCodeValidated={() => setIsCodigoValidado(true)}
        currentUsername={currentUsername}
        onLoginSuccess={handleLoginSuccess}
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
  onCodeValidated: () => void
  currentUsername: string
  onLoginSuccess: (username: string) => void
  onBackToLogin: () => void
}

function AppRoutes({
  themeMode,
  onToggleTheme,
  isLoggedIn,
  isCodigoValidado,
  onCodeValidated,
  currentUsername,
  onLoginSuccess,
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
            background: 'var(--banco-toggle-bg)',
            color: 'var(--banco-toggle-text)',
            border: '1px solid var(--banco-toggle-border)',
          }}
        >
          {themeMode === 'light' ? 'Modo oscuro' : 'Modo blanco'}
        </button>
      )}

      <Routes>
        <Route
          path="/"
          element={
            !isLoggedIn ? (
              <Navigate to="/login" replace />
            ) : !isCodigoValidado ? (
              <Navigate to="/codigo" replace />
            ) : (
              <Navigate to="/criptogramas" replace />
            )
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
              <CodigoPage onCodeSuccess={onCodeValidated} onBackToLogin={onBackToLogin} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/criptogramas"
          element={
            isLoggedIn && isCodigoValidado ? (
              <CriptogramasPage
                username={currentUsername}
                onLogout={onBackToLogin}
              />
            ) : (
              <Navigate to={isLoggedIn ? "/codigo" : "/login"} replace />
            )
          }
        />

        <Route
          path="/nuevas-llaves"
          element={
            isLoggedIn && isCodigoValidado ? (
              <NuevaLlavePage username={currentUsername} onLogout={onBackToLogin} />
            ) : (
              <Navigate to={isLoggedIn ? "/codigo" : "/login"} replace />
            )
          }
        />



        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

export default App