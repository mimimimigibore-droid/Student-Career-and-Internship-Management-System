import Application from "../models/Application.js";
import Job from "../models/Job.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const resumeDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../uploads/cvs"
);

export async function apply(input, student, uploadedResume) {
  const job = await Job.findOne({ _id: input.job, status: "open" });
  if (!job || (job.deadline && job.deadline < new Date())) {
    throw Object.assign(new Error("This job is not available."), { status: 404 });
  }
  if (job.createdBy.equals(student.id)) {
    throw Object.assign(new Error("You cannot apply to your own job posting."), { status: 400 });
  }
  return Application.create({
    job: job.id,
    student: student.id,
    coverLetter: input.coverLetter || "",
    resume: uploadedResume ? `/uploads/cvs/${uploadedResume.filename}` : "",
  });
}

export async function listStudentApplications(userId) {
  return Application.find({ student: userId })
    .populate("job", "title company location type status")
    .sort({ createdAt: -1 });
}

export async function listJobApplicants(jobId, user) {
  const job = await Job.findOne({ _id: jobId, createdBy: user.id });
  if (!job) throw Object.assign(new Error("Job not found or not owned by you."), { status: 404 });
  return Application.find({ job: jobId })
    .populate("student", "name email university major graduationYear skills")
    .populate("job", "title company")
    .select("+resume")
    .sort({ createdAt: -1 });
}

export async function updateApplicationStatus(id, status, user) {
  if (!["reviewing", "interview", "rejected", "accepted"].includes(status)) {
    throw Object.assign(new Error("Choose a valid application status."), { status: 400 });
  }
  const application = await Application.findById(id).populate("job");
  if (!application || !application.job.createdBy.equals(user.id)) {
    throw Object.assign(new Error("Application not found or not associated with your job."), { status: 404 });
  }
  application.status = status;
  await application.save();
  return application.populate("student", "name email");
}

export async function getResume(id, user) {
  const application = await Application.findById(id).populate("job", "createdBy");
  if (!application) {
    throw Object.assign(new Error("Application not found."), { status: 404 });
  }
  const isStudent = application.student.equals(user.id);
  const isEmployer = application.job.createdBy.equals(user.id);
  if (!isStudent && !isEmployer && user.role !== "admin") {
    throw Object.assign(new Error("You do not have permission to access this resume."), { status: 403 });
  }
  if (!application.resume) {
    throw Object.assign(new Error("No resume was included with this application."), { status: 404 });
  }
  const filename = path.basename(application.resume);
  return path.join(resumeDirectory, filename);
}
