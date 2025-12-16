import Head from 'next/head'
import { Bar, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend)

export default function Dashboard() {
  // Datos de ejemplo: proyectos por mes
  const meses = ['Ene','Feb','Mar','Abr','May','Jun']
  const proyectosData = {
    labels: meses,
    datasets: [
      { label: 'Proyectos completados', data: [3,5,2,4,6,7], backgroundColor: 'rgba(54,162,235,0.6)' }
    ]
  }

  // Datos de ejemplo: bids por equipo
  const equipos = ['Equipo A','Equipo B','Equipo C']
  const bidsData = {
    labels: equipos,
    datasets: [
      { label: 'Bids realizados (mes actual)', data: [12,9,5], backgroundColor: ['#4caf50','#ff9800','#f44336'] }
    ]
  }

  return (
    <div>
      <Head>
        <title>Dashboard - Mapa de Capacidades</title>
      </Head>
      <main style={{maxWidth:900, margin:'40px auto', padding:20}}>
        <h1>Dashboard — Proyectos y Bids</h1>
        <section style={{marginBottom:30}}>
          <h2>Proyectos por mes</h2>
          <Bar data={proyectosData} />
        </section>
        <section>
          <h2>Bids por equipo (mes actual)</h2>
          <Bar data={bidsData} />
        </section>
      </main>
    </div>
  )
}
