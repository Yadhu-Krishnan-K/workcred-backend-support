const router = require("express").Router();
const Notification = require("../models/Notification");
router.post("/", async (req, res) => {
  try {
    console.log("🔥 Notification API HIT", req.body);

    const { userId, title, message, link } = req.body;

    if (!userId || !title || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Save in DB
    const notification = await Notification.create({
      userId,
      title,
      message,
      link,
    });

    // Realtime emit
    const io = req.app.get("io");
    const socketId = getUserSocket(userId);

    if (socketId && io) {
      io.to(socketId).emit("newNotification", notification);
    }

    res.json(notification);

  } catch (err) {
    console.error("Notification POST error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get user notifications
router.get("/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Mark as read
router.put("/:id", async (req, res) => {
  console.log("🔥 Notification API HIT", req.body);
  try {
    console.log("🔥 Notification API HIT", req.body);
    await Notification.findByIdAndUpdate(req.params.id, {
      isRead: true,
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;