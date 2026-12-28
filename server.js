const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

// Set PRANK_PIN before starting the server for controller access.
const PIN = process.env.PRANK_PIN || "2468";
const controllerTokens = new Set();

app.use(express.static("public"));
app.get("/health", (_req, res) => res.json({ ok: true }));

io.on("connection", (socket) => {
  socket.on("controller:login", (pin) => {
    if (String(pin) === PIN) {
      const token = crypto.randomBytes(24).toString("hex");
      controllerTokens.add(token);
      socket.emit("controller:login-result", { ok: true, token });
    } else {
      socket.emit("controller:login-result", { ok: false });
    }
  });

  socket.on("controller:command", ({ token, command }) => {
    if (!controllerTokens.has(token)) return;
    const allowed = ["start", "stop", "alert", "reveal"];
    if (!allowed.includes(command)) return;
    io.emit("prank:command", command);
  });

  socket.on("disconnect", () => {});
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`JARVIS PRANK running at http://localhost:${PORT}`);
  console.log(`Controller: http://localhost:${PORT}/controller.html`);
  console.log(`Controller PIN: ${PIN} (change PRANK_PIN before sharing access)`);
});
