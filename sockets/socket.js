const Message = require("../models/Message");

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // Join private room
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
    });

    // Send message
    socket.on("sendMessage", async (data) => {

      try {

        // Save message
        const msg = new Message(data);
        await msg.save();

        // Send to both users
        io.to(data.roomId).emit("receiveMessage", data);

      } catch (err) {
        console.error("Message error:", err);
      }

    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });

  });

};
