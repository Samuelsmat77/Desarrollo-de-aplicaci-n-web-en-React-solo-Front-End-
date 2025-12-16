import Head from 'next/head'
import CapabilityMap from '../src/components/CapabilityMap'
import LoginButton from '../src/components/LoginButton'

export default function Home() {
  // Ejemplo de mapa de capacidades (puedes reemplazar con el real)
  const mapa = [
    { id: 1, nombre: 'Gestión de proyectos', nivel: 'Alto' },
    { id: 2, nombre: 'Desarrollo web', nivel: 'Medio' },
    { id: 3, nombre: 'QA y testing', nivel: 'Bajo' }
  ]

  return (
    <div>
      <Head>
        <title>Mapa de Capacidades</title>
      </Head>
      <main>
        <LoginButton />
        <h1>Mapa de Capacidades</h1>
        <CapabilityMap mapa={mapa} />
        <p>
          <a href="/dashboard">Ver dashboard (proyectos y bids)</a>
        </p>
      </main>
    </div>
  )
}
