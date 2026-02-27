// src/server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

// Create Express app
const app = express();

// Enable CORS so your React app can connect
app.use(cors({
  origin: "http://localhost:5173", // Replace with your React dev URL
  methods: ["GET", "POST"]
}));

// Parse JSON requests
app.use(express.json());

// Create HTTP server
const server = http.createServer(app);

// Attach Socket.IO to server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Same as above
    methods: ["GET", "POST"]
  }
});

// Listen for Socket.IO connections
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Example event: receive message from client
  socket.on("message", (data) => {
    console.log("Message received:", data);
    // Broadcast message to all clients
    io.emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start server
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
