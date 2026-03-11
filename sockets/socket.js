// const Message = require("../models/Message");

// module.exports = (io) => {

//   io.on("connection", (socket) => {

//     console.log("User connected:", socket.id);

//     // Join private room
//     socket.on("joinRoom", (roomId) => {
//       socket.join(roomId);
//     });

//     // Send message
//     socket.on("sendMessage", async (data) => {

//       try {

//         // Save message
//         const msg = new Message(data);
//         await msg.save();

//         // Send to both users
//         io.to(data.roomId).emit("receiveMessage", data);

//       } catch (err) {
//         console.error("Message error:", err);
//       }

//     });

//     socket.on("disconnect", () => {
//       console.log("User disconnected");
//     });

//   });

// };
const Message = require("../models/Message");
const Notification = require("../models/Notification");

const {
  addUser,
  removeUser,
  getUserSocket,
} = require("../utils/onlineUsers");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id);

    // Register user for realtime notifications
    socket.on("registerUser", (userId) => {
      addUser(userId, socket.id);
      console.log("✅ Registered:", userId);
    });

    // Join chat room
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
    });

    // Send message
    socket.on("sendMessage", async (data) => {
      try {
        // Save message
        const msg = new Message(data);
        await msg.save();

        // Emit chat message
        io.to(data.roomId).emit("receiveMessage", msg);

        // Create notification
        const notification = await Notification.create({
          userId: data.receiverId,
          title: "New Message",
          message: "You received a new message",
          link: `/chat?sender=${data.receiverId}&receiver=${data.senderId}`,
        });

        // Send realtime notification if online
        const receiverSocket = getUserSocket(data.receiverId);

        if (receiverSocket) {
          io.to(receiverSocket).emit("newNotification", notification);
        }

      } catch (err) {
        console.error("❌ Message error:", err);
      }
    });

    socket.on("call-user", (data)=>{
      const {from, to,roomId} = data
      const recieverSocketId = getUserSocket(to)
      io.to(recieverSocketId).emit("incoming-call",{roomId,from})
    });

    socket.on("end-call",(receiverId)=>{
      const recieverSocketId = getUserSocket(receiverId)
      io.to(recieverSocketId).emit("call-ended")
    })

    // Handle disconnect
    socket.on("disconnect", () => {
      removeUser(socket.id);
      console.log("❌ User disconnected:", socket.id);
    });
  });
};