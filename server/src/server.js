const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

let retos = [];

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  socket.emit("retosActuales", retos);

  socket.on("nuevoReto", (reto) => {
    const retoConDatos = {
      id: Date.now(),
      ...reto,
      fechaRegistro: new Date().toLocaleString(),
    };

    retos.push(retoConDatos);

    io.emit("retosActuales", retos);

    io.emit("mensajeChat", {
      usuario: reto.usuario,
      mensaje: `agregó el reto: ${reto.nombre}`,
      fecha: new Date().toLocaleString(),
    });
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado:", socket.id);
  });
});

const PORT = 4000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});