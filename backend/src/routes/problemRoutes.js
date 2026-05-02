import express from "express";
import {
  getProblems,
  getProblemById,
  createProblem,
  deleteProblem,
} from "../controllers/problemController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { updateProblem } from "../controllers/problemController.js";

const router = express.Router();

router.get("/", getProblems);
router.get("/:id", getProblemById);

router.post("/", protect, adminOnly, createProblem);
router.delete("/:id", protect, adminOnly, deleteProblem);
router.put("/:id", protect, adminOnly, updateProblem);

export default router;