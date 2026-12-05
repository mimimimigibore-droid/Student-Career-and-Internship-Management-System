import mongoose from "mongoose";

export function notFound(_request, _response, next) {
  next(Object.assign(new Error("Route not found."), { status: 404 }));
}

export function errorHandler(error, _request, response, _next) {
  const databaseUnavailable =
    mongoose.connection.readyState !== 1 ||
    error.name?.startsWith("Mongo") ||
    error.name === "MongooseError" ||
    error.name === "MongooseServerSelectionError";
  const status = databaseUnavailable
    ? 503
    :
    error.status ||
    (error.name === "ValidationError" || error.name === "CastError" ? 400 :
      error.code === 11000 ? 409 :
        error.name === "MulterError" || error.status === 400 ? 400 : 500);
  if (status >= 500) console.error(error);
  const message =
    error.code === 11000 ? "An account or record with this value already exists." :
      error.name === "MulterError" && error.code === "LIMIT_FILE_SIZE" ? "Resume must be 5 MB or smaller." :
        error.name === "CastError" ? "The requested record ID is invalid." :
          error.name === "ValidationError" ? Object.values(error.errors).map((item) => item.message).join(" ") :
            error.message;
  response.status(status).json({
    message: databaseUnavailable
      ? "The database is unavailable. Check the MongoDB connection and try again."
      : status >= 500
        ? "An unexpected server error occurred."
        : message,
  });
}
