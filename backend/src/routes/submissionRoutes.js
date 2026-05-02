import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    createSubmission,
    getMySubmissions,
} from "../controllers/submissionController.js";

const router = express.Router();

router.post("/", protect, createSubmission);
router.get("/me", protect, getMySubmissions);

export default router;