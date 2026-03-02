import Job from "../models/job.js";

export const createJob = async (req, res) => {
  const { title, description, category, location, salary } = req.body;
  const job = await Job.create({ title, description, category, location, salary, employer: req.user.id });
  res.status(201).json(job);
};

export const getJobs = async (req, res) => {
  const jobs = await Job.find({ employer: req.user.id });
  res.json(jobs);
};