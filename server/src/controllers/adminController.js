import User from '../models/User.js';
import Job from '../models/Job.js';

export const getAllUsers = async (_req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

export const blockUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { blocked: true }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.deleteOne();
  res.json({ message: 'User deleted' });
};

export const adminJobs = async (_req, res) => {
  const jobs = await Job.find().populate('postedBy', 'name email role').sort({ createdAt: -1 });
  res.json(jobs);
};
