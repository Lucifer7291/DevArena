import { useState } from "react";
import API_URL from "../../utils/api";

const initialForm = {
    title: "",
    difficulty: "Easy",
    description: "",
    tags: "",
    examples: [{ input: "", output: "" }],
    testCases: [{ input: "", expectedOutput: "", isHidden: false }],
};

function CreateProblem() {
    const [form, setForm] = useState(initialForm);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // 🔥 Handle dynamic fields
    const handleExampleChange = (index, field, value) => {
        const updated = [...form.examples];
        updated[index][field] = value;
        setForm({ ...form, examples: updated });
    };

    const handleTestCaseChange = (index, field, value) => {
        const updated = [...form.testCases];
        updated[index][field] = value;
        setForm({ ...form, testCases: updated });
    };

    const addExample = () => {
        setForm({
            ...form,
            examples: [...form.examples, { input: "", output: "" }],
        });
    };

    const addTestCase = () => {
        setForm({
            ...form,
            testCases: [
                ...form.testCases,
                { input: "", expectedOutput: "", isHidden: true },
            ],
        });
    };

    const removeExample = (index) => {
        const updated = form.examples.filter((_, i) => i !== index);
        setForm({ ...form, examples: updated });
    };

    const removeTestCase = (index) => {
        const updated = form.testCases.filter((_, i) => i !== index);
        setForm({ ...form, testCases: updated });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const payload = {
                title: form.title,
                difficulty: form.difficulty,
                description: form.description,
                tags: form.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),

                examples: form.examples,

                testCases: form.testCases,
            };

            const res = await fetch(`${API_URL}/api/problems`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Problem creation failed");
            }

            setMessage("✅ Problem created successfully");
            setForm(initialForm);
        } catch (err) {
            setMessage(err.message);
        }
    };

    return (
        <div>
            <h1 className="mb-6 text-2xl font-black text-main">
                Create Problem
            </h1>

            {message && (
                <div className="mb-5 rounded-xl border border-theme bg-card p-4 text-sm text-blue-400">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                {/* BASIC */}
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Problem title"
                    required
                    className="w-full rounded-xl border border-theme bg-card p-3"
                />

                <select
                    name="difficulty"
                    value={form.difficulty}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-theme bg-card p-3"
                >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                </select>

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Problem description"
                    required
                    className="w-full rounded-xl border border-theme bg-card p-3 min-h-28"
                />

                <input
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="Tags (comma separated)"
                    className="w-full rounded-xl border border-theme bg-card p-3"
                />

                {/* 🔥 EXAMPLES */}
                <div>
                    <h2 className="text-lg font-bold text-main mb-2">Examples</h2>

                    {form.examples.map((ex, i) => (
                        <div key={i} className="mb-3 p-3 border border-theme rounded">
                            <input
                                placeholder="Input"
                                value={ex.input}
                                onChange={(e) =>
                                    handleExampleChange(i, "input", e.target.value)
                                }
                                className="w-full mb-2 p-2 bg-card border border-theme rounded"
                            />

                            <input
                                placeholder="Output"
                                value={ex.output}
                                onChange={(e) =>
                                    handleExampleChange(i, "output", e.target.value)
                                }
                                className="w-full p-2 bg-card border border-theme rounded"
                            />

                            <button
                                type="button"
                                onClick={() => removeExample(i)}
                                className="text-red-400 text-sm mt-2"
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addExample}
                        className="text-blue-400 text-sm"
                    >
                        + Add Example
                    </button>
                </div>

                {/* 🔥 TEST CASES */}
                <div>
                    <h2 className="text-lg font-bold text-main mb-2">
                        Test Cases (Judge)
                    </h2>

                    {form.testCases.map((tc, i) => (
                        <div key={i} className="mb-3 p-3 border border-theme rounded">
                            <input
                                placeholder="Input"
                                value={tc.input}
                                onChange={(e) =>
                                    handleTestCaseChange(i, "input", e.target.value)
                                }
                                className="w-full mb-2 p-2 bg-card border border-theme rounded"
                            />

                            <input
                                placeholder="Expected Output"
                                value={tc.expectedOutput}
                                onChange={(e) =>
                                    handleTestCaseChange(i, "expectedOutput", e.target.value)
                                }
                                className="w-full mb-2 p-2 bg-card border border-theme rounded"
                            />

                            <label className="text-sm text-muted">
                                <input
                                    type="checkbox"
                                    checked={tc.isHidden}
                                    onChange={(e) =>
                                        handleTestCaseChange(i, "isHidden", e.target.checked)
                                    }
                                />
                                Hidden
                            </label>

                            <button
                                type="button"
                                onClick={() => removeTestCase(i)}
                                className="text-red-400 text-sm mt-2 ml-4"
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addTestCase}
                        className="text-blue-400 text-sm"
                    >
                        + Add Test Case
                    </button>
                </div>

                <button className="bg-green-600 px-6 py-3 text-white rounded">
                    Create Problem
                </button>
            </form>
        </div>
    );
}

export default CreateProblem;