import * as jobs from "../services/jobService.js";

export async function list(request, response) {
  response.json({ jobs: await jobs.listJobs(request.query) });
}

export async function get(request, response) {
  response.json({ job: await jobs.getJob(request.params.id) });
}

export async function create(request, response) {
  response.status(201).json({ job: await jobs.createJob(request.body, request.user) });
}

export async function mine(request, response) {
  response.json({ jobs: await jobs.listEmployerJobs(request.user.id) });
}

export async function changeStatus(request, response) {
  response.json({
    job: await jobs.updateJobStatus(request.params.id, request.body.status, request.user),
  });
}
