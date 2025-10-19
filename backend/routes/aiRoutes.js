import express from "express";
import { analyzeReport } from "../controllers/aiController.js";
import { protect } from "../middlewares/authMiddleware.js";


const router = express.Router();
router.post("/analyze", protect, analyzeReport);

export default router;
