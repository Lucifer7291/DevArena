import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getProfile, addXP, getLeaderboard } from "../controllers/userController.js";
import { convertXPToCoins } from "../controllers/userController.js";
import { redeemReward } from "../controllers/userController.js";
import { claimStreak } from "../controllers/userController.js";
import { unlockCourse } from "../controllers/userController.js";


const router = express.Router();

router.get("/profile", protect, getProfile);
router.post("/add-xp", protect, addXP);
router.get("/leaderboard", getLeaderboard);
router.post("/convert", protect, convertXPToCoins);
router.post("/redeem", protect, redeemReward);
router.post("/streak", protect, claimStreak);
router.post("/unlock-course", protect, unlockCourse);

export default router;