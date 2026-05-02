import { execFile } from "child_process";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const tempDir = path.join(process.cwd(), "temp");

if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

const safeDelete = (filePath) => {
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    } catch (err) {
        console.error("Temp cleanup error:", err.message);
    }
};

export const runCode = async (req, res) => {
    const { language, code } = req.body;

    if (!language || !code) {
        return res.status(400).json({ message: "Language and code required" });
    }

    if (language !== "javascript") {
        return res.status(400).json({
            message: "Only JavaScript is supported locally for now",
        });
    }

    const fileId = uuidv4();
    const filePath = path.join(tempDir, `${fileId}.js`);

    try {
        fs.writeFileSync(filePath, code, "utf8");

        execFile("node", [filePath], { timeout: 5000 }, (error, stdout, stderr) => {
            safeDelete(filePath);

            if (error) {
                return res.json({
                    success: false,
                    run: {
                        output: stderr || error.message || "Runtime error",
                    },
                });
            }

            return res.json({
                success: true,
                run: {
                    output: stdout || "",
                },
            });
        });
    } catch (err) {
        safeDelete(filePath);
        console.error("Local run error:", err.message);

        return res.status(500).json({
            message: "Execution failed",
        });
    }
};