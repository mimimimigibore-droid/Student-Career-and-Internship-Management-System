import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["student", "employer", "admin"], required: true },
    university: { type: String, trim: true, maxlength: 120, default: "" },
    major: { type: String, trim: true, maxlength: 120, default: "" },
    graduationYear: { type: Number, min: 2000, max: 2100 },
    skills: { type: [String], default: [] },
    bio: { type: String, trim: true, maxlength: 2000, default: "" },
    company: { type: String, trim: true, maxlength: 160, default: "" },
    website: { type: String, trim: true, maxlength: 300, default: "" },
  },
  { timestamps: true }
);

userSchema.pre("save", async function hashPassword() {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  const user = this.toObject();
  delete user.password;
  return user;
};

export default mongoose.model("User", userSchema);
