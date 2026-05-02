import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API_URL from "../../utils/api";

const ITEMS_PER_PAGE = 6;

function Problems() {
    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchProblems = async () => {
            try {
                const res = await fetch(`${API_URL}/api/problems`);
                const data = await res.json();

                if (!res.ok) throw new Error(data.message || "Failed to load problems");

                setProblems(data);
            } catch (err) {
                console.error(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProblems();
    }, []);

    if (loading) {
        return <div className="py-20 text-center text-muted">Loading problems...</div>;
    }

    let filtered = problems.filter((problem) =>
        problem.title.toLowerCase().includes(search.toLowerCase())
    );

    if (filter !== "All") {
        filtered = filtered.filter((problem) => problem.difficulty === filter);
    }

    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    const start = (page - 1) * ITEMS_PER_PAGE;
    const current = filtered.slice(start, start + ITEMS_PER_PAGE);

    return (
        <div className="mx-auto max-w-7xl px-4 py-20">
            <h1 className="mb-6 text-3xl font-black text-main md:text-4xl">
                Coding Problems
            </h1>

            <div className="mb-8 flex flex-col gap-4 md:flex-row">
                <input
                    type="text"
                    placeholder="Search problems..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                    className="flex-1 rounded-lg border border-theme bg-card px-4 py-2 text-main outline-none placeholder:text-muted focus:border-blue-500"
                />

                <div className="flex flex-wrap gap-2">
                    {["All", "Easy", "Medium", "Hard"].map((level) => (
                        <button
                            key={level}
                            onClick={() => {
                                setFilter(level);
                                setPage(1);
                            }}
                            className={`rounded-lg px-4 py-2 text-sm transition ${filter === level
                                    ? "bg-blue-600 text-white"
                                    : "bg-card text-muted hover:bg-blue-500/20"
                                }`}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {current.map((problem) => (
                    <Link
                        key={problem._id}
                        to={`/dashboard/solve/${problem._id}`}
                        className="rounded-2xl border border-theme bg-soft p-5 transition hover:border-blue-500/50"
                    >
                        <h3 className="mb-2 text-lg font-bold text-main">
                            {problem.title}
                        </h3>

                        <span
                            className={`rounded px-2 py-1 text-xs ${problem.difficulty === "Easy"
                                    ? "bg-green-500/20 text-green-400"
                                    : problem.difficulty === "Medium"
                                        ? "bg-yellow-500/20 text-yellow-400"
                                        : "bg-red-500/20 text-red-400"
                                }`}
                        >
                            {problem.difficulty}
                        </span>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {problem.tags?.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded bg-card px-2 py-1 text-xs text-muted"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="mt-4 text-sm text-blue-400">Solve →</div>
                    </Link>
                ))}
            </div>

            {current.length === 0 && (
                <div className="mt-10 rounded-2xl border border-theme bg-soft p-8 text-center text-muted">
                    No problems found.
                </div>
            )}

            {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-6">
                    <button
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        className="rounded-lg border border-theme px-4 py-2 text-muted hover:text-blue-400"
                    >
                        ←
                    </button>

                    <span className="text-muted">
                        {page} / {totalPages}
                    </span>

                    <button
                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        className="rounded-lg border border-theme px-4 py-2 text-muted hover:text-blue-400"
                    >
                        →
                    </button>
                </div>
            )}
        </div>
    );
}

export default Problems;