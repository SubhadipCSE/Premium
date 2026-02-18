import mongoose from "mongoose";

const schema = new mongoose.Schema({
  title: String,
  description: String,
  instructor: String,
  duration: String,
  category: String
});

export default mongoose.model("Course", schema);