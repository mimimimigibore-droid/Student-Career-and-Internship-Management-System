import * as applications from "../services/applicationService.js";
import fs from "node:fs";

export async function apply(request, response) {
  response.status(201).json({
    application: await applications.apply(request.body, request.user, request.file),
  });
}

export async function mine(request, response) {
  response.json({ applications: await applications.listStudentApplications(request.user.id) });
}

export async function applicants(request, response) {
  response.json({
    applications: await applications.listJobApplicants(request.params.jobId, request.user),
  });
}

export async function changeStatus(request, response) {
  response.json({
    application: await applications.updateApplicationStatus(
      request.params.id,
      request.body.status,
      request.user
    ),
  });
}

export async function resume(request, response, next) {
  try {
    const filePath = await applications.getResume(request.params.id, request.user);
    response.type("application/pdf");
    response.setHeader("Content-Disposition", 'attachment; filename="resume.pdf"');
    const stream = fs.createReadStream(filePath);
    stream.on("error", next);
    stream.pipe(response);
  } catch (error) {
    next(error);
  }
}
