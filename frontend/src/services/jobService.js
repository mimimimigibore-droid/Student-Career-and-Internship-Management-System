import { request } from "./api.js";

export const getJobs = (search = "") =>
  request(`/jobs${search ? `?search=${encodeURIComponent(search)}` : ""}`);
export const getJob = (id) => request(`/jobs/${id}`);
export const getMyJobs = () => request("/jobs/mine");
export const createJob = (values) =>
  request("/jobs", { method: "POST", body: JSON.stringify(values) });
export const updateJobStatus = (id, status) =>
  request(`/jobs/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
