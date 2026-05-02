import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../../utils/api";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Registration failed");
            }

            localStorage.setItem("devarena-user", JSON.stringify(data));
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto grid min-h-[75vh] max-w-6xl items-center px-4 py-16 lg:grid-cols-2 lg:gap-10">
            <div className="hidden lg:block">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    JOIN THE ARENA
                </p>

                <h1 className="mt-3 text-5xl font-black text-main">
                    Start learning like a player.
                </h1>

                <p className="mt-5 max-w-lg text-muted">
                    Create your account, earn XP, unlock courses, complete missions, and
                    rise through ranks.
                </p>
            </div>

            <div className="rounded-3xl border border-theme bg-soft p-6 md:p-8">
                <h2 className="text-2xl font-black text-main">Create Account</h2>

                <p className="mt-2 text-sm text-muted">
                    Join DevArena and begin your coding journey.
                </p>

                {error && (
                    <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="mt-6 space-y-4">
                    <div>
                        <label className="text-sm text-muted">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none placeholder:text-muted focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-muted">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none placeholder:text-muted focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-muted">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={6}
                            className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none placeholder:text-muted focus:border-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Create Account"}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-muted">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-blue-400">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;