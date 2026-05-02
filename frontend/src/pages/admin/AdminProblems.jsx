import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_URL from "../../utils/api";

function AdminProblems() {
    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProblems = async () => {
        try {
            const res = await fetch(`${API_URL}/api/problems`);
            const data = await res.json();
            setProblems(data);
        } catch (err) {
            console.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProblems();
    }, []);

    // 🔥 DELETE FUNCTION
    const handleDelete = async (id) => {
        const confirmDelete = confirm("Delete this problem?");
        if (!confirmDelete) return;

        try {
            const user = JSON.parse(localStorage.getItem("devarena-user"));

            const res = await fetch(`${API_URL}/api/problems/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Delete failed");
            }

            // 🔥 instant UI update
            setProblems((prev) => prev.filter((p) => p._id !== id));
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) {
        return <div className="text-muted">Loading...</div>;
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-black text-main">
                    Admin Problems
                </h1>

                <Link
                    to="/dashboard/admin/create-problem"
                    className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-500"
                >
                    + Create
                </Link>
            </div>

            <div className="space-y-4">
                {problems.map((p) => (
                    <div
                        key={p._id}
                        className="flex items-center justify-between rounded-2xl border border-theme bg-card p-4"
                    >
                        <div>
                            <h2 className="font-bold text-main">{p.title}</h2>
                            <p className="text-sm text-muted">{p.difficulty}</p>
                        </div>

                        <div className="flex gap-3">
                            {/* ✏️ Edit (next step) */}
                            <Link
                                to={`/dashboard/admin/edit-problem/${p._id}`}
                                className="rounded-lg border border-theme px-3 py-1 text-sm text-blue-400 hover:border-blue-500"
                            >
                                Edit
                            </Link>

                            {/* 🗑 Delete */}
                            <button
                                onClick={() => handleDelete(p._id)}
                                className="rounded-lg border border-red-500 px-3 py-1 text-sm text-red-400 hover:bg-red-500/10"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {problems.length === 0 && (
                    <div className="text-muted text-center mt-10">
                        No problems found.
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminProblems;