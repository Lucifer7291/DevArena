import mongoose from "mongoose";
import Problem from "../models/Problem.js";

export const getProblems = async (req, res) => {
    try {
        const problems = await Problem.find().select("title difficulty tags");
        res.json(problems);
    } catch (err) {
        console.error("Get problems error:", err.message);
        res.status(500).json({ message: "Failed to load problems" });
    }
};

export const getProblemById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid problem ID. Use MongoDB _id.",
            });
        }

        const problem = await Problem.findById(id);

        if (!problem) {
            return res.status(404).json({ message: "Problem not found" });
        }

        res.json(problem);
    } catch (err) {
        console.error("Get problem error:", err.message);
        res.status(500).json({ message: "Failed to load problem" });
    }
};

export const createProblem = async (req, res) => {
    try {
        const problem = await Problem.create(req.body);
        res.status(201).json(problem);
    } catch (err) {
        console.error("Create problem error:", err.message);
        res.status(500).json({ message: "Failed to create problem" });
    }
};

export const updateProblem = async (req, res) => {
    try {
        const { id } = req.params;

        const problem = await Problem.findById(id);
        if (!problem) {
            return res.status(404).json({ message: "Problem not found" });
        }

        const updated = await Problem.findByIdAndUpdate(id, req.body, {
            new: true,
        });

        res.json(updated);
    } catch (err) {
        console.error("Update problem error:", err.message);
        res.status(500).json({ message: "Failed to update problem" });
    }
};

export const deleteProblem = async (req, res) => {
    try {
        const problem = await Problem.findById(req.params.id);

        if (!problem) {
            return res.status(404).json({ message: "Problem not found" });
        }

        await problem.deleteOne();

        res.json({ message: "Problem deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};