import Connection from '../models/Connection.js';
import User from '../models/User.js';

export const sendConnectionRequest = async (req, res) => {
  try {
    const recipient = await User.findById(req.body.recipient);
    if (!recipient) return res.status(404).json({ message: 'User not found' });

    const existing = await Connection.findOne({ requester: req.user._id, recipient: recipient._id });
    if (existing) return res.status(400).json({ message: 'Request already sent' });

    const request = await Connection.create({ requester: req.user._id, recipient: recipient._id });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Could not send request', error: error.message });
  }
};

export const respondConnectionRequest = async (req, res) => {
  const request = await Connection.findById(req.params.id);
  if (!request) return res.status(404).json({ message: 'Request not found' });

  if (request.recipient.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  request.status = req.body.status;
  await request.save();
  res.json(request);
};

export const suggestedConnections = async (req, res) => {
  const users = await User.find({
    _id: { $ne: req.user._id },
    blocked: false,
    role: { $in: ['student', 'alumni'] }
  })
    .select('name role university department currentJob company')
    .limit(10);

  res.json(users);
};
