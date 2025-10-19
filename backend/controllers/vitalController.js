import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import Vital from "../models/Vital.js";

export const addVital = async (req, res) => {
  try {
    const { bp, sugar, weight, notes, date } = req.body;

    const vital = await Vital.create({
      user: req.user._id,
      bp,
      sugar,
      weight,
      notes,
      date,
    });

    res.status(201).json(vital);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVitals = async (req, res) => {
  try {
    const vitals = await Vital.find({ user: req.user._id }).sort({ date: -1 });
    res.json(vitals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteVital = async (req, res) => {
  try {
    const vital = await Vital.findById(req.params.id);

    if (!vital) return res.status(404).json({ message: "Vital not found" });

    if (vital.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await vital.deleteOne();
    res.json({ message: "Vital deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
