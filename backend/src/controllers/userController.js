import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

export async function updateProfile(request, response) {
  const allowed = ["name", "university", "major", "graduationYear", "skills", "bio", "company", "website"];
  for (const field of allowed) {
    if (Object.hasOwn(request.body, field)) request.user[field] = request.body[field];
  }
  await request.user.save();
  response.json({ user: request.user.toSafeObject() });
}

export async function dashboard(request, response) {
  if (request.user.role === "student") {
    const [applications, openJobs] = await Promise.all([
      Application.countDocuments({ student: request.user.id }),
      Job.countDocuments({ status: "open" }),
    ]);
    return response.json({ stats: { applications, openJobs } });
  }
  if (request.user.role === "employer") {
    const jobs = await Job.find({ createdBy: request.user.id }).select("_id status");
    const jobIds = jobs.map((job) => job.id);
    const [applications, openJobs] = await Promise.all([
      Application.countDocuments({ job: { $in: jobIds } }),
      Job.countDocuments({ createdBy: request.user.id, status: "open" }),
    ]);
    return response.json({ stats: { applications, openJobs } });
  }
  const [users, jobs, applications] = await Promise.all([
    User.countDocuments(),
    Job.countDocuments(),
    Application.countDocuments(),
  ]);
  response.json({ stats: { users, jobs, applications } });
}

export async function adminUsers(_request, response) {
  response.json({ users: await User.find().select("-password").sort({ createdAt: -1 }).limit(100) });
}
