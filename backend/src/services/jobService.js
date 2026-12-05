import Job from "../models/Job.js";

export async function listJobs(query) {
  const filter = {
    status: "open",
    $or: [{ deadline: { $exists: false } }, { deadline: null }, { deadline: { $gte: new Date() } }],
  };
  if (query.type) filter.type = query.type;
  if (query.search?.trim()) {
    filter.$text = { $search: query.search.trim() };
  }
  return Job.find(filter).populate("createdBy", "name company").sort({ createdAt: -1 }).limit(100);
}

export async function getJob(id) {
  const job = await Job.findById(id).populate("createdBy", "name company");
  if (!job || job.status !== "open" || (job.deadline && job.deadline < new Date())) {
    throw Object.assign(new Error("Job not found or no longer available."), { status: 404 });
  }
  return job;
}

export async function createJob(input, user) {
  const job = await Job.create({
    ...input,
    company: user.company || input.company,
    createdBy: user.id,
  });
  return job.populate("createdBy", "name company");
}

export async function listEmployerJobs(userId) {
  return Job.find({ createdBy: userId }).sort({ createdAt: -1 });
}

export async function updateJobStatus(id, status, user) {
  if (!["open", "closed"].includes(status)) {
    throw Object.assign(new Error("Status must be open or closed."), { status: 400 });
  }
  const job = await Job.findOneAndUpdate(
    { _id: id, createdBy: user.id },
    { status },
    { new: true, runValidators: true }
  );
  if (!job) throw Object.assign(new Error("Job not found or not owned by you."), { status: 404 });
  return job;
}
