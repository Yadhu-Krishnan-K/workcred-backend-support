const router = require("express").Router();
const Message = require("../models/Message");

// Get chat history
router.get("/:user1/:user2", async (req, res) => {

  const { user1, user2 } = req.params;

  try {

    const messages = await Message.find({
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
