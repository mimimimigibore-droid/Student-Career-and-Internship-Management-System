import { request } from "./api.js";

export const applyToJob = (job, coverLetter, resume) => {
  const body = new FormData();
  body.set("job", job);
  body.set("coverLetter", coverLetter);
  if (resume) body.set("resume", resume);
  return request("/applications", { method: "POST", body });
};
export const getMyApplications = () => request("/applications/mine");
export const getApplicants = (jobId) => request(`/applications/job/${jobId}`);
export const updateApplicationStatus = (id, status) =>
  request(`/applications/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
