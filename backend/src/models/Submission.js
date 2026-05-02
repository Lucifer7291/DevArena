import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        problemId: {
            type: Number,
            required: true,
        },

        code: {
            type: String,
            required: true,
        },

        language: {
            type: String,
            default: "javascript",
        },

        status: {
            type: String,
            enum: ["Accepted", "Wrong"],
            required: true,
        },

        output: String,
    },
    { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);