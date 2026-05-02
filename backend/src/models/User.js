import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },

        // 🔥 ROLE SYSTEM
        role: {
            type: String,
            enum: ["user", "staff", "admin"],
            default: "user",
        },

        xp: { type: Number, default: 0 },
        coins: { type: Number, default: 0 },
        level: { type: Number, default: 1 },

        ownedRewards: [
            {
                title: String,
                type: String,
            },
        ],

        unlockedCourses: [
            {
                courseId: String,
            },
        ],

        streak: { type: Number, default: 0 },
        lastActive: { type: Date },
    },
    { timestamps: true }
);

export default mongoose.model("User", userSchema);