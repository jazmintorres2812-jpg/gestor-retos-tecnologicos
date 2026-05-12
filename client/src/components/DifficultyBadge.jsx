function DifficultyBadge({ dificultad = "Bajo" }) {
  return (
    <span className={`badge ${dificultad.toLowerCase()}`}>
      Dificultad: {dificultad}
    </span>
  )
}

export default DifficultyBadge