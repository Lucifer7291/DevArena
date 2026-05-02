import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        examples: [
            {
                input: String,
                output: String,
            },
        ],

        testCases: [
            {
                input: String,
                expectedOutput: String,
            },
        ],

        tags: [String],
    },
    { timestamps: true }
);

export default mongoose.model("Problem", problemSchema);