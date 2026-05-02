import Submission from "../models/Submission.js";

export const createSubmission = async (req, res) => {
    try {
        const { problemId, code, language, status, output } = req.body;

        const submission = await Submission.create({
            user: req.user._id,
            problemId,
            code,
            language,
            status,
            output,
        });

        res.json(submission);
    } catch (err) {
        console.error("Submit error:", err.message);
        res.status(500).json({ message: "Submission failed" });
    }
};

export const getMySubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({
            user: req.user._id,
        }).sort({ createdAt: -1 });

        res.json(submissions);
    } catch (err) {
        res.status(500).json({ message: "Fetch failed" });
    }
};