import User from "../models/User.js";

export const getProfile = async (req, res) => {
    try {
        if (!req.user?._id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (err) {
        console.error("Profile error:", err.message);
        res.status(500).json({ message: "Server error while loading profile" });
    }
};

export const addXP = async (req, res) => {
    try {
        if (!req.user?._id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        const xpToAdd = Number(req.body.xp);

        if (!xpToAdd || xpToAdd <= 0) {
            return res.status(400).json({ message: "Valid XP amount is required" });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.xp += xpToAdd;
        user.level = Math.floor(user.xp / 1000) + 1;

        await user.save();

        res.json({
            xp: user.xp,
            level: user.level,
            coins: user.coins,
        });
    } catch (err) {
        console.error("Add XP error:", err.message);
        res.status(500).json({ message: "Server error while adding XP" });
    }
};

export const getLeaderboard = async (req, res) => {
    try {
        const users = await User.find({})
            .select("name xp level coins")
            .sort({ xp: -1 })
            .limit(10);

        res.json(users);
    } catch (err) {
        console.error("Leaderboard error:", err.message);
        res.status(500).json({ message: "Server error while loading leaderboard" });
    }
};

export const convertXPToCoins = async (req, res) => {
    try {
        const { xp } = req.body;

        if (!req.user?._id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (xp <= 0 || xp > user.xp) {
            return res.status(400).json({ message: "Invalid XP amount" });
        }

        const coinsEarned = Math.floor(xp / 10);

        user.xp -= xp;
        user.coins += coinsEarned;

        user.level = Math.floor(user.xp / 1000) + 1;

        await user.save();

        res.json({
            xp: user.xp,
            coins: user.coins,
            level: user.level,
        });
    } catch (err) {
        console.error("Convert error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};

export const redeemReward = async (req, res) => {
    try {
        const { title, cost, type } = req.body;

        if (!req.user?._id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.coins < cost) {
            return res.status(400).json({ message: "Not enough coins" });
        }

        const alreadyOwned = user.ownedRewards?.some(
            (r) => r.title === title
        );

        if (alreadyOwned) {
            return res.status(400).json({ message: "Already redeemed" });
        }

        user.coins -= cost;

        user.ownedRewards = user.ownedRewards || [];
        user.ownedRewards.push({ title, type });

        await user.save();

        res.json({
            coins: user.coins,
            ownedRewards: user.ownedRewards,
        });
    } catch (err) {
        console.error("Redeem error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};

export const claimStreak = async (req, res) => {
    try {
        if (!req.user?._id) {
            return res.status(401).json({ message: "User not authorized" });
        }

        const user = await User.findById(req.user._id);

        const today = new Date();
        const last = user.lastActive ? new Date(user.lastActive) : null;

        const isSameDay =
            last &&
            last.toDateString() === today.toDateString();

        if (isSameDay) {
            return res.status(400).json({ message: "Already claimed today" });
        }

        const diffDays = last
            ? Math.floor((today - last) / (1000 * 60 * 60 * 24))
            : null;

        if (diffDays === 1) {
            user.streak += 1;
        } else {
            user.streak = 1;
        }

        // 🔥 Reward XP based on streak
        const rewardXP = 20 + user.streak * 5;

        user.xp += rewardXP;
        user.level = Math.floor(user.xp / 1000) + 1;

        user.lastActive = today;

        await user.save();

        res.json({
            streak: user.streak,
            xp: user.xp,
            level: user.level,
            rewardXP,
        });

    } catch (err) {
        console.error("Streak error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};

export const unlockCourse = async (req, res) => {
    try {
        const { courseId, cost } = req.body;

        if (!req.user?._id) {
            return res.status(401).json({ message: "Not authorized" });
        }

        const user = await User.findById(req.user._id);

        const alreadyUnlocked = user.unlockedCourses?.some(
            (c) => c.courseId === courseId
        );

        if (alreadyUnlocked) {
            return res.status(400).json({ message: "Already unlocked" });
        }

        if (user.coins < cost) {
            return res.status(400).json({ message: "Not enough coins" });
        }

        user.coins -= cost;

        user.unlockedCourses = user.unlockedCourses || [];
        user.unlockedCourses.push({ courseId });

        await user.save();

        res.json({
            coins: user.coins,
            unlockedCourses: user.unlockedCourses,
        });

    } catch (err) {
        console.error("Unlock error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};