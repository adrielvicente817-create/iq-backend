const express = require("express");
const cors = require("cors");
const { WebSocketServer } = require("ws");

const app = express();
app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.send("ONLINE");
});

// 🔥 IMPORTANTE: porta dinâmica (Render/Cloud)
const PORT = process.env.PORT || 3001;

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log("Backend ONLINE:", PORT);
});

// WebSocket Server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("[WS] Cliente conectado");

  ws.send(JSON.stringify({
    type: "CONNECTED",
    status: "ONLINE"
  }));

  const interval = setInterval(() => {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify({
        type: "HEARTBEAT",
        time: Date.now()
      }));
    }
  }, 3000);

  ws.on("close", () => {
    clearInterval(interval);
    console.log("[WS] Cliente desconectado");
  });
});