import DifficultyBadge from "./DifficultyBadge"

function ChallengeCard({ reto }) {
  return (
    <div className="card">
      <h3>{reto.nombre}</h3>

      <p><strong>Contexto:</strong> {reto.contexto}</p>
      <p><strong>Solución:</strong> {reto.solucion}</p>
      <p><strong>Tecnología:</strong> {reto.tecnologia}</p>

      <DifficultyBadge dificultad={reto.dificultad} />

      <p><strong>Fecha límite:</strong> {reto.fecha}</p>
      <p><strong>Estado:</strong> {reto.estado}</p>
    </div>
  )
}

export default ChallengeCard