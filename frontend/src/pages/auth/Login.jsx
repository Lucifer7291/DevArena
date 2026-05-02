import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../../utils/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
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

      {/* Left */}
      <div className="hidden lg:block">
        <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
          WELCOME BACK
        </p>

        <h1 className="mt-3 text-5xl font-black text-main">
          Continue your arena journey.
        </h1>

        <p className="mt-5 max-w-lg text-muted">
          Login to track XP, continue missions, solve problems, and climb the leaderboard.
        </p>
      </div>

      {/* Form */}
      <div className="rounded-3xl border border-theme bg-soft p-6 md:p-8">

        <h2 className="text-2xl font-black text-main">Login</h2>

        <p className="mt-2 text-sm text-muted">
          Enter your details to access DevArena.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">

          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="text-sm text-muted">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none placeholder:text-muted focus:border-blue-500"
            />

            <div className="mt-2 text-right">
              <Link to="/forgot-password" className="text-xs text-blue-400">
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="mt-5 text-center text-sm text-muted">
          New to DevArena?{" "}
          <Link to="/register" className="font-semibold text-blue-400">
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;