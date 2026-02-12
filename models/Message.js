const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    senderId: String,   // client or company ID
    receiverId: String,
    message: String,
    roomId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
