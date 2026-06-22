import mongoose from "mongoose";

const schema = new mongoose.Schema({
  aktivitas: { type: String, require: true },
  status: { type: Boolean, default: false },
});

const model = mongoose.model("aktivitas", schema);

export default model;
