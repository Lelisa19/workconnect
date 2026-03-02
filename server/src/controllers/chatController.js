// server/src/controllers/chatController.js
import Message from "../models/message.js";

// GET messages for a chat
export const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST a new message
export const sendMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const message = await Message.create({
      chatId: req.params.chatId,
      sender: req.user.id,
      content,
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};