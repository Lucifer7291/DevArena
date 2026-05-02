import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import API_URL from "../../utils/api";

import { addXP } from "../../utils/xp";
import { updateMission } from "../../utils/missions";
import { runCode } from "../../utils/codeRunner";
import { saveSubmission } from "../../utils/submission";

const PROBLEM_REWARD_XP = 75;

function SolveProblem() {
    const { id } = useParams();

    const [problem, setProblem] = useState(null);
    const [loadingPage, setLoadingPage] = useState(true);

    const [code, setCode] = useState("");
    const [language, setLanguage] = useState("javascript");
    const [runResult, setRunResult] = useState("");
    const [submitStatus, setSubmitStatus] = useState("");
    const [passed, setPassed] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProblem = async () => {
            try {
                const res = await fetch(`${API_URL}/api/problems/${id}`);
                const data = await res.json();

                if (!res.ok) throw new Error(data.message || "Failed to load problem");

                setProblem(data);
            } catch (err) {
                console.error(err.message);
            } finally {
                setLoadingPage(false);
            }
        };

        fetchProblem();
    }, [id]);

    if (loadingPage) {
        return <div className="py-20 text-center text-muted">Loading problem...</div>;
    }

    if (!problem) {
        return <div className="p-10 text-main">Problem not found</div>;
    }

    const calculateMatch = (actual, expected) => {
        const cleanActual = (actual || "").trim().replace(/\r/g, "");
        const cleanExpected = (expected || "").trim().replace(/\r/g, "");

        const maxLength = Math.max(cleanActual.length, cleanExpected.length);
        if (maxLength === 0) return 100;

        let matchCount = 0;

        for (let i = 0; i < Math.min(cleanActual.length, cleanExpected.length); i++) {
            if (cleanActual[i] === cleanExpected[i]) matchCount++;
        }

        return Math.floor((matchCount / maxLength) * 100);
    };

    const handleRun = async () => {
        try {
            if (!code.trim()) {
                setRunResult("❌ Execution Error\nReason: Code editor is empty.");
                setPassed(false);
                return;
            }

            if (!problem.testCases || problem.testCases.length === 0) {
                setRunResult("❌ Judge Error\nReason: No test cases found for this problem.");
                setPassed(false);
                return;
            }

            setLoading(true);
            setRunResult("Running...");
            setPassed(false);
            setSubmitStatus("");

            const data = await runCode({
                language,
                version: "*",
                code,
            });

            const output = (data?.run?.output || "").trim().replace(/\r/g, "");

            if (!data?.success && output) {
                setRunResult(`❌ Execution Error\nReason: ${output}`);
                setPassed(false);
                return;
            }

            let totalPercent = 0;

            problem.testCases.forEach((test) => {
                totalPercent += calculateMatch(output, test.expectedOutput);
            });

            const avgPercent = Math.floor(totalPercent / problem.testCases.length);
            const allPassed = avgPercent === 100;

            setPassed(allPassed);

            if (allPassed) {
                setRunResult(
                    `✅ Accepted\nCorrectness: 100%\nVisible cases passed. Hidden cases also passed.`
                );
            } else if (avgPercent > 0) {
                setRunResult(
                    `❌ Partial Match\nCorrectness: ${avgPercent}%\nReason: Output partially matches required result.\nSome hidden/visible cases may have failed.`
                );
            } else {
                setRunResult(
                    "❌ Wrong Answer\nCorrectness: 0%\nReason: Output does not match required result.\nSome hidden/visible cases failed."
                );
            }
        } catch (err) {
            setRunResult(`❌ Execution Error\nReason: ${err.message}`);
            setPassed(false);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async () => {
        try {
            if (!passed) {
                setSubmitStatus("❌ Solve correctly before submitting");

                await saveSubmission({
                    problemId: problem._id,
                    code,
                    language,
                    status: "Wrong",
                    output: runResult || "Not passed",
                });

                return;
            }

            if (submitted) return;

            await saveSubmission({
                problemId: problem._id,
                code,
                language,
                status: "Accepted",
                output: runResult,
            });

            await addXP(PROBLEM_REWARD_XP);
            updateMission("problem");

            setSubmitted(true);
            setSubmitStatus("🎉 Submission saved + XP earned");
        } catch (err) {
            setSubmitStatus(err.message);
        }
    };

    const visibleTestCount =
        problem.testCases?.filter((test) => !test.isHidden).length || 0;

    const hiddenTestCount =
        problem.testCases?.filter((test) => test.isHidden).length || 0;

    return (
        <div className="min-h-screen bg-main text-main">
            <div className="flex items-center justify-between border-b border-theme px-6 py-4">
                <Link to="/dashboard/problems" className="text-sm text-blue-400">
                    ← Back
                </Link>

                <div className="flex items-center gap-3">
                    <span className="rounded bg-green-500/10 px-3 py-1 text-xs text-green-400">
                        {problem.difficulty}
                    </span>

                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="rounded border border-theme bg-card px-3 py-1 text-sm text-main"
                    >
                        <option value="javascript">JavaScript</option>
                    </select>
                </div>
            </div>

            <div className="grid h-[calc(100vh-70px)] lg:grid-cols-2">
                <section className="overflow-y-auto border-r border-theme p-6">
                    <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                        PROBLEM
                    </p>

                    <h1 className="mt-3 text-3xl font-black text-main">
                        {problem.title}
                    </h1>

                    <p className="mt-4 leading-7 text-muted">{problem.description}</p>

                    {problem.examples?.length > 0 && (
                        <div className="mt-8">
                            <h2 className="text-xl font-bold text-main">Examples</h2>

                            {problem.examples.map((example, index) => (
                                <div
                                    key={index}
                                    className="mt-3 rounded-2xl border border-theme bg-card p-4 text-sm"
                                >
                                    {example.input && (
                                        <p className="text-muted">
                                            <span className="font-semibold text-main">Input:</span>{" "}
                                            {example.input}
                                        </p>
                                    )}

                                    <p className="mt-2 text-muted">
                                        <span className="font-semibold text-main">Output:</span>{" "}
                                        {example.output}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-8 rounded-2xl border border-theme bg-soft p-5">
                        <h2 className="font-bold text-main">Judge Info</h2>

                        <p className="mt-2 text-sm text-muted">
                            Your code will be checked against visible and hidden test cases.
                            Hidden expected outputs are not shown.
                        </p>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-theme bg-card p-3">
                                <p className="text-xs text-muted">Visible Cases</p>
                                <h3 className="mt-1 text-xl font-black text-main">
                                    {visibleTestCount}
                                </h3>
                            </div>

                            <div className="rounded-xl border border-theme bg-card p-3">
                                <p className="text-xs text-muted">Hidden Cases</p>
                                <h3 className="mt-1 text-xl font-black text-main">
                                    {hiddenTestCount}
                                </h3>
                            </div>
                        </div>

                        <p className="mt-4 text-sm text-blue-400">
                            Example: if output is <span className="font-semibold">Hello</span>,
                            write <span className="font-semibold">console.log("Hello");</span>
                        </p>
                    </div>
                </section>

                <section className="flex flex-col">
                    <textarea
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value);
                            setSubmitted(false);
                            setPassed(false);
                            setRunResult("");
                            setSubmitStatus("");
                        }}
                        placeholder="// Write your JavaScript code here..."
                        className="flex-1 resize-none bg-black p-4 font-mono text-sm text-green-400 outline-none"
                    />

                    <div className="flex items-center justify-between border-t border-theme p-4">
                        <div className="flex gap-3">
                            <button
                                onClick={handleRun}
                                disabled={loading}
                                className="rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-500 disabled:opacity-50"
                            >
                                {loading ? "Running..." : "Run Code"}
                            </button>

                            <button
                                onClick={handleSubmit}
                                disabled={submitted}
                                className="rounded-xl bg-green-600 px-5 py-2 text-white transition hover:bg-green-500 disabled:opacity-50"
                            >
                                {submitted ? "Submitted" : "Submit"}
                            </button>
                        </div>

                        <span className="text-sm text-muted">
                            Reward: +{PROBLEM_REWARD_XP} XP
                        </span>
                    </div>

                    <div className="border-t border-theme bg-card p-4">
                        <p className="mb-2 text-sm text-muted">Judge Result</p>

                        <pre
                            className={`whitespace-pre-wrap rounded-xl border border-theme bg-main p-4 text-sm ${passed ? "text-green-400" : "text-blue-400"
                                }`}
                        >
                            {runResult || "Run code to see result..."}
                        </pre>
                    </div>

                    {submitStatus && (
                        <div className="border-t border-theme px-4 py-3 text-sm text-yellow-400">
                            {submitStatus}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default SolveProblem;