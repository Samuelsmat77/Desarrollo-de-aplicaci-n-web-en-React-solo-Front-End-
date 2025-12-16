import styles from './CapabilityMap.module.css'

export default function CapabilityMap({ mapa }) {
  return (
    <div className={styles.container}>
      {mapa.map(item => (
        <div key={item.id} className={styles.card}>
          <h3>{item.nombre}</h3>
          <p>Nivel: {item.nivel}</p>
        </div>
      ))}
    </div>
  )
}
