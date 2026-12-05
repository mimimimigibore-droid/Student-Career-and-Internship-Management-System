import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    company: { type: String, required: true, trim: true, maxlength: 160 },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    type: {
      type: String,
      enum: ["Internship", "Full-time", "Part-time", "Co-op"],
      required: true,
    },
    description: { type: String, required: true, trim: true, maxlength: 10000 },
    requirements: { type: [String], default: [] },
    deadline: { type: Date },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["open", "closed"], default: "open" },
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", company: "text", location: "text", description: "text" });

export default mongoose.model("Job", jobSchema);
