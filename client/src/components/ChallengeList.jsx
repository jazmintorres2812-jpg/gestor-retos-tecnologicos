import { useEffect, useState } from "react";
import socket from "../services/socket";

function ChallengeList() {
  const [retos, setRetos] = useState([]);

  useEffect(() => {
    socket.on("retosActuales", (data) => {
      setRetos(data);
    });

    return () => {
      socket.off("retosActuales");
    };
  }, []);

  return (
    <section className="retos-section">
      <h2>Retos registrados</h2>

      {retos.length === 0 ? (
        <p className="sin-retos">Aún no hay retos registrados.</p>
      ) : (
        <div className="retos-grid">
          {retos.map((reto) => (
            <div className="reto-card" key={reto.id}>
              <h3>{reto.nombre}</h3>

              <p>
                <strong>Usuario:</strong> {reto.usuario}
              </p>

              <p>
                <strong>Contexto:</strong> {reto.contexto}
              </p>

              <p>
                <strong>Solución:</strong> {reto.solucion}
              </p>

              <p>
                <strong>Dificultad:</strong> {reto.dificultad}
              </p>

              <p>
                <strong>Prioridad:</strong> {reto.prioridad}
              </p>

              <p>
                <strong>Fecha límite:</strong> {reto.fecha}
              </p>

              <p>
                <strong>Estado:</strong> {reto.estado}
              </p>

              <p className="fecha-registro">
                Registrado el: {reto.fechaRegistro}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ChallengeList;