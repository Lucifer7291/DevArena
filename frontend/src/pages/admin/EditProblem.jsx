import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_URL from "../../utils/api";

function EditProblem() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        difficulty: "Easy",
        description: "",
    });

    useEffect(() => {
        const fetchProblem = async () => {
            const res = await fetch(`${API_URL}/api/problems/${id}`);
            const data = await res.json();
            setForm(data);
        };

        fetchProblem();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("devarena-user"));

        const res = await fetch(`${API_URL}/api/problems/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${user.token}`,
            },
            body: JSON.stringify(form),
        });

        if (res.ok) {
            alert("Updated successfully");
            navigate("/dashboard/admin/problems");
        }
    };

    return (
        <div>
            <h1 className="text-2xl font-black text-main mb-6">
                Edit Problem
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
                <input
                    value={form.title}
                    onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                    }
                    className="w-full p-3 bg-card border border-theme rounded"
                />

                <select
                    value={form.difficulty}
                    onChange={(e) =>
                        setForm({ ...form, difficulty: e.target.value })
                    }
                    className="w-full p-3 bg-card border border-theme rounded"
                >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                </select>

                <textarea
                    value={form.description}
                    onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                    }
                    className="w-full p-3 bg-card border border-theme rounded"
                />

                <button className="bg-green-600 px-6 py-3 text-white rounded">
                    Save Changes
                </button>
            </form>
        </div>
    );
}

export default EditProblem;