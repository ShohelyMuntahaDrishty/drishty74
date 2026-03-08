import Job from '../models/Job.js';

export const createJob = async (req, res) => {
  try {
    if (req.user.role !== 'alumni' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only alumni can post jobs' });
    }

    const job = await Job.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Could not create job', error: error.message });
  }
};

export const listJobs = async (_req, res) => {
  const jobs = await Job.find().populate('postedBy', 'name company role').sort({ createdAt: -1 });
  res.json(jobs);
};

export const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    if (!job.applicants.includes(req.user._id)) {
      job.applicants.push(req.user._id);
      await job.save();
    }

    res.json({ message: 'Applied successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Could not apply to job', error: error.message });
  }
};

export const deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });

  if (req.user.role !== 'admin' && job.postedBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  await job.deleteOne();
  res.json({ message: 'Job deleted' });
};
