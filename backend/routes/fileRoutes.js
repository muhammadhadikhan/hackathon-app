import express from "express";
import multer from "multer";
import { protect } from "../middlewares/authMiddleware.js";
import { uploadReport, getUserReports, getReportById } from "../controllers/reportControllers.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });
router.post("/upload", protect, upload.single("file"), uploadReport);
router.get("/", protect, getUserReports);
router.get("/:id", protect, getReportById);

export default router;
