
// const express = require("express");
// const http = require("http");
// const cors = require("cors");
// const { Server } = require("socket.io");
// require("dotenv").config();

// // Import files
// const connectDB = require("./config/db");
// const chatRoutes = require("./routes/chat.routes");

// // App setup
// const app = express();
// const server = http.createServer(app);

// // Middlewares
// app.use(
//   cors({
//     origin: process.env.CLIENT_URL, // Next.js URL
//     credentials: true,
//   })
// );

// app.use(express.json());

// // Connect MongoDB
// connectDB();

// // API Routes
// app.use("/api/chat", chatRoutes);

// // Socket.IO setup
// const io = new Server(server, {
//   cors: {
//     origin: process.env.CLIENT_URL,
//     methods: ["GET", "POST"],
//     credentials: true,
//   },
// });

// // Load socket logic
// require("./sockets/socket")(io);

// // Health check (optional, good for testing)
// app.get("/", (req, res) => {
//   res.send("Chat Server Running 🚀");
// });

// // Start server
// const PORT = process.env.PORT || 4000;

// server.listen(PORT, () => {
//   console.log("=================================");
//   console.log("🚀 Server running on port:", PORT);
//   console.log("🌐 Client URL:", process.env.CLIENT_URL);
//   console.log("=================================");
// });

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./config/db");

const chatRoutes = require("./routes/chat.routes");
const notificationRoutes = require("./routes/notification.routes");

const app = express();
const server = http.createServer(app);

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/chat", chatRoutes);
app.use("/api/notifications", notificationRoutes);

// Socket Setup
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

// Load socket logic
require("./sockets/socket")(io);

// Health check
app.get("/", (req, res) => {
  res.send("🚀 Server Running");
});

// Start
const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log("=================================");
  console.log("🚀 Server running on port:", PORT);
  console.log("🌐 Client URL:", process.env.CLIENT_URL);
  console.log("=================================");
});