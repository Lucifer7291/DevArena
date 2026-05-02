import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import DashboardSidebar from "../components/common/DashboardSidebar";
import ThemeToggle from "../components/ui/ThemeToggle";

function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("devarena-user");
        window.location.href = "/";
    };

    return (
        <div className="min-h-screen bg-main text-main">
            <div className="flex">
                <DashboardSidebar />

                {/* Mobile Sidebar */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <div
                            className="absolute inset-0 bg-black/50"
                            onClick={() => setSidebarOpen(false)}
                        />

                        <div className="relative h-full w-72">
                            <DashboardSidebar mobile onClose={() => setSidebarOpen(false)} />
                        </div>
                    </div>
                )}

                <div className="min-h-screen flex-1">
                    <header className="sticky top-0 z-40 border-b border-theme bg-main/80 backdrop-blur-xl">
                        <div className="flex items-center justify-between px-4 py-4 lg:px-8">

                            {/* Left */}
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    className="rounded-xl border border-theme px-3 py-2 text-muted lg:hidden"
                                >
                                    ☰
                                </button>

                                <div>
                                    <p className="text-sm text-muted">User Portal</p>
                                    <h1 className="font-bold text-main">Dashboard</h1>
                                </div>
                            </div>

                            {/* Right (ICON BASED) */}
                            <div className="flex items-center gap-3">
                                <ThemeToggle />

                                {/* Home */}
                                <div className="group relative">
                                    <Link
                                        to="/"
                                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-theme text-lg text-muted transition hover:border-blue-500 hover:text-blue-400"
                                    >
                                        🏠
                                    </Link>

                                    <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                                        Home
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
                            </div>
                        </div>
                    </header>

                    <main className="p-4 lg:p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}

export default DashboardLayout;