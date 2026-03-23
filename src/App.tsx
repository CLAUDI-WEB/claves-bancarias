import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CriptogramasPage from './pages/CriptogramasPage'
import DemoReactBasicoPage from './pages/DemoReactBasicoPage'
import LoginPage from './pages/LoginPage'
import NuevaLlavePage from './pages/NuevaLlavePage'

type ThemeMode = 'light' | 'dark'
type AuthState = {
  isLoggedIn: boolean
  isCodigoValidado: boolean
  username: string
  password: string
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
    return { isLoggedIn: false, isCodigoValidado: false, username: '', password: '' }
  }

  const savedAuth = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (!savedAuth) {
    return { isLoggedIn: false, isCodigoValidado: false, username: '', password: '' }
  }

  try {
    const parsedAuth = JSON.parse(savedAuth) as Partial<AuthState>
    return {
      isLoggedIn: Boolean(parsedAuth.isLoggedIn),
      isCodigoValidado: Boolean(parsedAuth.isCodigoValidado),
      username: typeof parsedAuth.username === 'string' ? parsedAuth.username : '',
      password: typeof parsedAuth.password === 'string' ? parsedAuth.password : '',
    }
  } catch {
    return { isLoggedIn: false, isCodigoValidado: false, username: '', password: '' }
  }
}

function App() {
  const initialAuth = getInitialAuthState()
  const [isLoggedIn, setIsLoggedIn] = useState(initialAuth.isLoggedIn)
  const [isCodigoValidado, setIsCodigoValidado] = useState(initialAuth.isCodigoValidado)
  const [currentUsername, setCurrentUsername] = useState(initialAuth.username)
  const [currentPassword, setCurrentPassword] = useState(initialAuth.password)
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
        password: currentPassword,
      }),
    )
  }, [isLoggedIn, isCodigoValidado, currentUsername, currentPassword])

  const handleLoginSuccess = (username: string, password: string) => {
    const normalizedUsername = username.trim()
    const normalizedPassword = password.trim()

    setIsLoggedIn(true)
    setIsCodigoValidado(false)
    setCurrentUsername(normalizedUsername)
    setCurrentPassword(normalizedPassword)

    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        isLoggedIn: true,
        isCodigoValidado: false,
        username: normalizedUsername,
        password: normalizedPassword,
      }),
    )
  }



  const handleBackToLogin = () => {
    setIsLoggedIn(false)
    setIsCodigoValidado(false)
    setCurrentUsername('')
    setCurrentPassword('')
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
        currentUsername={currentUsername}
        currentPassword={currentPassword}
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
  currentUsername: string
  currentPassword: string
  onLoginSuccess: (username: string, password: string) => void
  onBackToLogin: () => void
}

function AppRoutes({
  themeMode,
  onToggleTheme,
  isLoggedIn,
  currentUsername,
  currentPassword,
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
            background: 'var(--cca-toggle-bg)',
            color: 'var(--cca-toggle-text)',
            border: '1px solid var(--cca-toggle-border)',
          }}
        >
          {themeMode === 'light' ? 'Modo oscuro' : 'Modo blanco'}
        </button>
      )}

      <Routes>
        {/* Antes la ruta raiz evaluaba tambien isCodigoValidado:
        <Route
          path="/"
          element={
            <Navigate
              to={isLoggedIn ? (isCodigoValidado ? '/criptogramas' : '/codigo') : '/login'}
              replace
            />
          }
        />
        */}
        <Route
          path="/"
          element={
            <Navigate
              to={isLoggedIn ? '/criptogramas' : '/login'}
              replace
            />
          }
        />

        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={onLoginSuccess} />}
        />


        {/* Si quieren que vuelva a codigo, cambiar /criptogramas por /codigo */}
        <Route
          path="/codigo"
          element={<Navigate to="/criptogramas" replace />}
        />

        {/* Antes /criptogramas exigia login y codigo validado:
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
        */}
        <Route
          path="/criptogramas"
          element={
            isLoggedIn ? (
              <CriptogramasPage
                username={currentUsername}
                password={currentPassword}
                onLogout={onBackToLogin}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Antes /nuevas-llaves exigia login y codigo validado:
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
        */}
        <Route
          path="/nuevas-llaves"
          element={
            isLoggedIn ? (
              <NuevaLlavePage username={currentUsername} onLogout={onBackToLogin} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />



         <Route
          path="/demo-react-basico"
          element={<DemoReactBasicoPage onLogout={onBackToLogin} />}
        />


        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

export default App