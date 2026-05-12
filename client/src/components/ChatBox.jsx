import { useEffect, useState } from "react";
import socket from "../services/socket";

function ChatBox() {
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    socket.on("mensajeChat", (mensaje) => {
      setMensajes((prev) => [...prev, mensaje]);
    });

    return () => {
      socket.off("mensajeChat");
    };
  }, []);

  return (
    <section className="chat-box">
      <h2>Actividad de usuarios</h2>

      {mensajes.length === 0 ? (
        <p className="sin-retos">Aquí aparecerá quién agregó cada reto.</p>
      ) : (
        mensajes.map((msg, index) => (
          <div className="chat-message" key={index}>
            <strong>{msg.usuario}</strong> {msg.mensaje}
            <br />
            <small>{msg.fecha}</small>
          </div>
        ))
      )}
    </section>
  );
}

export default ChatBox;