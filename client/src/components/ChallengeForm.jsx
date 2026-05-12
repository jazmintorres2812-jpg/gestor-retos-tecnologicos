import { useState } from "react";
import socket from "../services/socket";

function ChallengeForm() {
  const [usuario, setUsuario] = useState("");
  const [nombre, setNombre] = useState("");
  const [contexto, setContexto] = useState("");
  const [solucion, setSolucion] = useState("");
  const [dificultad, setDificultad] = useState("");
  const [prioridad, setPrioridad] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("");

  const registrarReto = (e) => {
    e.preventDefault();

    const nuevoReto = {
      usuario,
      nombre,
      contexto,
      solucion,
      dificultad,
      prioridad,
      fecha,
      estado,
    };

    socket.emit("nuevoReto", nuevoReto);

    setNombre("");
    setContexto("");
    setSolucion("");
    setDificultad("");
    setPrioridad("");
    setFecha("");
    setEstado("");
  };

  return (
    <form className="form-card" onSubmit={registrarReto}>
      <input
        type="text"
        placeholder="Tu nombre"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Nombre del reto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />

      <textarea
        placeholder="Contexto del problema"
        value={contexto}
        onChange={(e) => setContexto(e.target.value)}
        required
      />

      <textarea
        placeholder="Solución propuesta"
        value={solucion}
        onChange={(e) => setSolucion(e.target.value)}
        required
      />

      <select
        value={dificultad}
        onChange={(e) => setDificultad(e.target.value)}
        required
      >
        <option value="">Selecciona dificultad</option>
        <option value="Bajo">Bajo</option>
        <option value="Medio">Medio</option>
        <option value="Alto">Alto</option>
      </select>

      <select
        value={prioridad}
        onChange={(e) => setPrioridad(e.target.value)}
        required
      >
        <option value="">Selecciona prioridad</option>
        <option value="Baja">Baja</option>
        <option value="Media">Media</option>
        <option value="Alta">Alta</option>
      </select>

      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        required
      />

      <select
        value={estado}
        onChange={(e) => setEstado(e.target.value)}
        required
      >
        <option value="">Selecciona estado</option>
        <option value="Propuesto">Propuesto</option>
        <option value="En proceso">En proceso</option>
        <option value="Resuelto">Resuelto</option>
      </select>

      <button type="submit">Registrar reto</button>
    </form>
  );
}

export default ChallengeForm;