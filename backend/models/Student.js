import mongoose from "mongoose";

const schema = new mongoose.Schema({
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "student" }
});

export default mongoose.model("Student", schema);