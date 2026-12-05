import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const uploadDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../uploads/cvs"
);
const allowedTypes = new Set(["application/pdf"]);

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (_request, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      callback(null, `${Date.now()}-${randomUUID()}${extension}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    if (!allowedTypes.has(file.mimetype) || path.extname(file.originalname).toLowerCase() !== ".pdf") {
      return callback(Object.assign(new Error("Resume must be a PDF file."), { status: 400 }));
    }
    callback(null, true);
  },
});

export default upload;
