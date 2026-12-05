# API Documentation

The endpoint summary and access levels are maintained in the root
[README](../README.md#api-overview). All request and response bodies are JSON,
except `POST /api/applications`, which accepts `multipart/form-data` with
`job`, optional `coverLetter`, and optional PDF `resume` fields.

Protected requests require `Authorization: Bearer <token>`. Errors return a
JSON body containing a `message` and an appropriate HTTP status.
