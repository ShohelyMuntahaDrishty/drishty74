import Message from '../models/Message.js';

export const sendMessage = async (req, res) => {
  try {
    const message = await Message.create({
      sender: req.user._id,
      receiver: req.body.receiver,
      content: req.body.content
    });
    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'Could not send message', error: error.message });
  }
};

export const getConversation = async (req, res) => {
  const userId = req.params.userId;
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: userId },
      { sender: userId, receiver: req.user._id }
    ]
  })
    .sort({ createdAt: 1 })
    .populate('sender receiver', 'name email');

  res.json(messages);
};
