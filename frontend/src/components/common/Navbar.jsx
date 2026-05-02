import { Link } from "react-router-dom";
import { useState } from "react";
import ThemeToggle from "../ui/ThemeToggle";

function Navbar() {
    const [learnOpen, setLearnOpen] = useState(false);
    const [practiceOpen, setPracticeOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem("devarena-user"));

    const handleLogout = () => {
        localStorage.removeItem("devarena-user");
        window.location.href = "/";
    };

    return (
        <header className="sticky top-0 z-50 border-b border-theme bg-main/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

                {/* Logo */}
                <Link to="/" className="text-xl font-bold text-main">
                    Dev<span className="text-blue-400">Arena</span>
                </Link>

                {/* Nav */}
                <nav className="hidden items-center gap-8 text-sm md:flex">

                    <Link to="/" className="text-muted hover:text-blue-400">
                        Home
                    </Link>

                    {/* Learn */}
                    <div
                        className="relative"
                        onMouseEnter={() => setLearnOpen(true)}
                        onMouseLeave={() => setLearnOpen(false)}
                    >
                        <button className="text-muted hover:text-blue-400">
                            Learn ▾
                        </button>

                        {learnOpen && (
                            <div className="absolute top-5 w-44 rounded-2xl border border-theme bg-soft p-3 shadow-xl">
                                <Link to="/courses" className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400">
                                    Courses
                                </Link>
                                <Link to="/roadmaps" className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400">
                                    Roadmaps
                                </Link>
                                <Link to="/tutorials" className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400">
                                    Tutorials
                                </Link>
                                <Link to="/notes" className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400">
                                    Notes
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Practice (ONLY IF LOGGED IN) */}
                    {user && (
                        <div
                            className="relative"
                            onMouseEnter={() => setPracticeOpen(true)}
                            onMouseLeave={() => setPracticeOpen(false)}
                        >
                            <button className="text-muted hover:text-blue-400">
                                Practice ▾
                            </button>

                            {practiceOpen && (
                                <div className="absolute top-5 w-44 rounded-2xl border border-theme bg-soft p-3 shadow-xl">
                                    <Link
                                        to="/dashboard/problems"
                                        className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400"
                                    >
                                        Problems
                                    </Link>

                                    <Link
                                        to="/dashboard/quiz"
                                        className="block rounded-lg px-3 py-2 text-muted hover:bg-card hover:text-blue-400"
                                    >
                                        Quiz
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}

                    <Link to="/leaderboard" className="text-muted hover:text-blue-400">
                        Leaderboard
                    </Link>

                </nav>

                {/* Right */}
                <div className="hidden items-center gap-3 md:flex">
                    <ThemeToggle />

                    {user ? (
                        <>
                            {/* Account */}
                            <div className="group relative">
                                <Link
                                    to="/dashboard"
                                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-theme text-lg text-muted transition hover:border-blue-500 hover:text-blue-400"
                                >
                                    👤
                                </Link>

                                <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                                    Account
                                </span>
                            </div>

                            {/* Logout */}
                            <div className="group relative">
                                <button
                                    onClick={handleLogout}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-lg text-red-400 transition hover:bg-red-500/20"
                                >
                                    ⏻
                                </button>

                                <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                                    Logout
                                </span>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="rounded-lg border border-theme px-4 py-2 text-muted transition hover:border-blue-500 hover:text-blue-400"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-500"
                            >
                                Join
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </header>
    );
}

export default Navbar;