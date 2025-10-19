import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ["report", "prescription", "other"],
      default: "report",
    },
    aiSummary: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("File", fileSchema);
