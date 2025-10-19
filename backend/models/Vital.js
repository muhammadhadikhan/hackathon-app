
import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bp: { type: String },
  sugar: { type: String },
  weight: { type: String },
  notes: { type: String },
  date: { type: Date, default: Date.now },
});

const Vital = mongoose.model("Vital", vitalSchema);
export default Vital;
