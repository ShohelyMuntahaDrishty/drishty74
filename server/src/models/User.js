import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ['student', 'alumni', 'admin'],
      default: 'student'
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    profilePhoto: { type: String, default: '' },
    university: { type: String, default: '' },
    department: { type: String, default: '' },
    graduationYear: { type: Number },
    currentJob: { type: String, default: '' },
    company: { type: String, default: '' },
    skills: [{ type: String }],
    bio: { type: String, default: '' },
    blocked: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
