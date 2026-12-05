import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    coverLetter: { type: String, trim: true, maxlength: 5000, default: "" },
    resume: { type: String, default: "", select: false },
    status: {
      type: String,
      enum: ["submitted", "reviewing", "interview", "rejected", "accepted"],
      default: "submitted",
    },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, student: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);
