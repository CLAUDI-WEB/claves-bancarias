import { useState } from 'react'
import AdminNavbar from '../components/AdminNavbar'

// Paso 1 de 9:
// Definimos el tipo de propiedades (props) que recibe esta pagina.
// En este caso solo recibimos onLogout para usar el boton de cerrar sesion en el navbar.
interface DemoReactBasicoPageProps {
  onLogout: () => void
}

// Paso 2 de 9:
// Este es el componente principal de la pagina.
// Un componente en React es una funcion que retorna JSX (la interfaz).
export default function DemoReactBasicoPage({ onLogout }: DemoReactBasicoPageProps) {
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          'linear-gradient(160deg, var(--cca-page-bg) 0%, var(--cca-page-bg-mid) 55%, var(--cca-page-bg-end) 100%)',
      }}
    >
      <AdminNavbar onLogout={onLogout} />

      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* Paso 3 de 9:
            Este titulo y texto son contenido estatico (no cambian con estado). */}
        <h1
          className="text-2xl font-bold mb-2"
          style={{ color: 'var(--cca-text-primary)', fontFamily: "'PT Sans', sans-serif" }}
        >
          Pagina React Basica
        </h1>
        <p className="text-sm mb-8" style={{ color: 'var(--cca-text-muted)' }}>
          Ejemplo simple de componentes funcionales y useState.
        </p>

        {/* Paso 4 de 9:
            Reutilizamos componentes hijos.
            React permite dividir la interfaz en piezas pequenas y faciles de mantener. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ContadorCard />
          <TextoCard />
          <ColorBtnCard />
        </div>
      </main>
    </div>
  )
}

// ─── Componente 3: Boton que cambia de color ────────────────────────────────

function ColorBtnCard() {
  // 1. Creo la variable de estado.
  //    'activo' empieza en false (boton apagado).
  //    'setActivo' es la funcion que React nos entrega para cambiar ese valor.
  const [activo, setActivo] = useState(false)

  // 2. Creo la funcion que se ejecuta al hacer click.
  //    Le digo a React: "cambia activo al valor opuesto al que tiene ahora".
  //    Si era false → pasa a true. Si era true → pasa a false.
  const alternarColor = () => {
    setActivo(!activo)
  }

  // 3. Los estilos del boton dependen del estado 'activo'.
  //    Si activo es true  → fondo verde brillante.
  //    Si activo es false → fondo azul suave.
  const estiloBoton = activo
    ? { background: 'rgba(0,176,80,0.85)', border: '1px solid #00B050', color: '#ffffff' }
    : { background: 'rgba(0,87,184,0.2)',  border: '1px solid rgba(0,229,255,0.45)', color: 'var(--cca-text-primary)' }

  return (
    <section
      className="rounded-xl p-5"
      style={{
        background: 'var(--cca-card-bg)',
        border: '1px solid var(--cca-cyan-border)',
        boxShadow: 'var(--cca-card-shadow)',
      }}
    >
      <h2 className="text-lg font-semibold mb-2" style={{ color: 'var(--cca-text-primary)' }}>
        Componente 3: Boton de color
      </h2>

      {/* Mostramos el estado actual como texto para que sea visible el cambio. */}
      <p className="text-xs mb-4" style={{ color: 'var(--cca-text-muted)' }}>
        Estado actual: <strong>{activo ? 'ACTIVO' : 'INACTIVO'}</strong>
      </p>

      {/* 4. Uso: el boton llama a alternarColor al hacer click.
              Su estilo cambia segun el valor de activo en cada render. */}
      <button
        type="button"
        onClick={alternarColor}
        className="px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 active:scale-95"
        style={estiloBoton}
      >
        {activo ? 'Apagar' : 'Activar'}
      </button>
    </section>
  )
}

// ─── Componente 1: Contador ───────────────────────────────────────────────────

// Paso 5 de 9:
// Componente hijo: ejemplo de contador con useState.
function ContadorCard() {
  // Paso 6 de 9:
  // useState crea una variable de estado y una funcion para actualizarla.
  // contador empieza en 0.
  const [contador, setContador] = useState(0)

  return (
    <section
      className="rounded-xl p-5"
      style={{
        background: 'var(--cca-card-bg)',
        border: '1px solid var(--cca-cyan-border)',
        boxShadow: 'var(--cca-card-shadow)',
      }}
    >
      <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--cca-text-primary)' }}>
        Componente 1: Contador
      </h2>

      {/* Paso 7 de 9:
          Mostramos el valor actual del estado en pantalla. */}
      <p className="text-sm mb-4" style={{ color: 'var(--cca-text-muted)' }}>
        Valor actual: <strong>{contador}</strong>
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setContador(contador + 1)}
          className="px-3 py-1.5 rounded-md text-xs font-semibold"
          style={{
            background: 'rgba(0,87,184,0.2)',
            border: '1px solid rgba(0,229,255,0.45)',
            color: 'var(--cca-text-primary)',
          }}
        >
          {/* Al hacer click, sumamos 1 al estado contador. */}
          +1
        </button>

        <button
          type="button"
          onClick={() => setContador(0)}
          className="px-3 py-1.5 rounded-md text-xs font-semibold"
          style={{
            background: 'var(--cca-ghost-bg)',
            border: '1px solid var(--cca-ghost-border)',
            color: 'var(--cca-ghost-text)',
          }}
        >
          {/* Al hacer click, volvemos el contador a 0. */}
          Reset
        </button>
      </div>
    </section>
  )
}

// Paso 8 de 9:
// Segundo componente hijo: input controlado con useState.
function TextoCard() {
  // Estado para guardar lo que escribe el usuario.
  const [nombre, setNombre] = useState('')

  return (
    <section
      className="rounded-xl p-5"
      style={{
        background: 'var(--cca-card-bg)',
        border: '1px solid var(--cca-cyan-border)',
        boxShadow: 'var(--cca-card-shadow)',
      }}
    >
      <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--cca-text-primary)' }}>
        Componente 2: Input en vivo
      </h2>

      <input
        type="text"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        placeholder="Escribe tu nombre"
        className="w-full px-3 py-2 rounded text-sm outline-none mb-3"
        style={{
          background: 'var(--cca-input-bg)',
          border: '1px solid var(--cca-input-border)',
          color: 'var(--cca-input-text)',
          fontFamily: "'PT Sans', sans-serif",
        }}
      />

      {/* Paso 9 de 9:
          Renderizado reactivo: al cambiar nombre, este texto se actualiza automaticamente. */}
      <p className="text-sm" style={{ color: 'var(--cca-text-muted)' }}>
        Hola {nombre || '...'}. Este texto cambia con useState.
      </p>
    </section>
  )
}
