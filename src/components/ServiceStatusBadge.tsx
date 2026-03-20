import { useEffect, useState } from 'react'

interface ServiceStatusBadgeProps {
  intervaloMs?: number
  className?: string
}

type EstadoServicio = 'consultando' | 'disponible' | 'no_disponible'

// Flujo 2: (simula una llamada a backend)
// Punto Axios 1: este mock es donde tentativamente  comenzare  a llamar a axios cuando lo cree no borrar
function consultarEstadoServicioMock() {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(true), 650)
  })
}

export default function ServiceStatusBadge({
  intervaloMs = 10_000,
  className = 'fixed right-4 top-28 z-[55]',
}: ServiceStatusBadgeProps) {
  // Flujo 1: declaro variales de funciones especiales react para manejo de estados
  const [estadoServicio, setEstadoServicio] = useState<EstadoServicio>('consultando')
  const [ultimaConsultaServicio, setUltimaConsultaServicio] = useState('--:--:--')
  const [contadorConsultasServicio, setContadorConsultasServicio] = useState(0)

  useEffect(() => {
    let activo = true
    let consultaEnCurso = false

    const cargarEstadoServicio = async () => {
      if (!activo || consultaEnCurso) return
      consultaEnCurso = true

      try {
        // Punto Axios 2: aqui comienza la llamada al servicio cuando se carga la vista.
        // Reemplaza consultarEstadoServicioMock() por servicio cuando cambie a axios.
        const marcaTiempo = new Date().toLocaleTimeString('es-CL', { hour12: false })
        console.log(`[Flujo 5] Consultando estado del servicio... ${marcaTiempo}`)
        const disponible = await consultarEstadoServicioMock()
        if (!activo) return
        setEstadoServicio(disponible ? 'disponible' : 'no_disponible')
        setUltimaConsultaServicio(marcaTiempo)
        setContadorConsultasServicio(prev => prev + 1)
      } catch {
        if (!activo) return
        setEstadoServicio('no_disponible')
        setUltimaConsultaServicio(new Date().toLocaleTimeString('es-CL', { hour12: false }))
        setContadorConsultasServicio(prev => prev + 1)
      } finally {
        consultaEnCurso = false
      }
    }

    // Llamada inmediata al montar la vista
    cargarEstadoServicio()

    // Flujo 5: repite la consulta cada intervaloMs milisegundos.
    const intervalo = setInterval(cargarEstadoServicio, intervaloMs)

    return () => {
      activo = false
      // Flujo 5: limpieza del intervalo al desmontar la vista (evita memory leaks).
      clearInterval(intervalo)
    }
  }, [intervaloMs])

  const colorEstadoServicio =
    estadoServicio === 'disponible'
      ? '#16a34a'
      : estadoServicio === 'no_disponible'
        ? '#dc2626'
        : '#ca8a04'

  // Flujo 4: aqui se muestra el resultado de consultarEstadoServicioMock()
  const textoEstadoServicio =
    estadoServicio === 'disponible'
      ? `Status: OK · ${ultimaConsultaServicio} · #${contadorConsultasServicio}`
      : estadoServicio === 'no_disponible'
        ? `Status: NO disponible · ${ultimaConsultaServicio} · #${contadorConsultasServicio}`
        : `Status: consultando... · ${ultimaConsultaServicio} · #${contadorConsultasServicio}`

  return (
    // Flujo 3: uso del servicio en la vista (badge de estado)
    <div className={className}>
      <span
        className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold shadow-md"
        style={{
          background: '#0b1220',
          color: '#e5e7eb',
          border: `1px solid ${colorEstadoServicio}`,
          boxShadow: `0 0 10px ${colorEstadoServicio}55`,
          fontFamily: "'PT Sans', sans-serif",
        }}
      >
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorEstadoServicio }} />
        {textoEstadoServicio}
      </span>
    </div>
  )
}