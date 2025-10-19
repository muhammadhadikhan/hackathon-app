import express from "express";
import { addVital, getVitals, deleteVital } from "../controllers/vitalController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addVital);

router.get("/", protect, getVitals);
router.delete("/:id", protect, deleteVital);

export default router;
