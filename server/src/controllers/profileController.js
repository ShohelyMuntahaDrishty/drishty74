import User from '../models/User.js';

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
};

export const updateProfile = async (req, res) => {
  try {
    const fields = [
      'profilePhoto',
      'name',
      'university',
      'department',
      'graduationYear',
      'currentJob',
      'company',
      'skills',
      'bio'
    ];

    const updates = {};
    fields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const updated = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Could not update profile', error: error.message });
  }
};

export const recentAlumni = async (_req, res) => {
  const alumni = await User.find({ role: 'alumni', blocked: false })
    .select('-password')
    .sort({ createdAt: -1 })
    .limit(8);
  res.json(alumni);
};
