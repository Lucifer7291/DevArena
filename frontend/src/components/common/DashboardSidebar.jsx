import { NavLink, Link } from "react-router-dom";

const userMenuItems = [
    { name: "Overview", path: "/dashboard" },
    { name: "My Courses", path: "/dashboard/courses" },
    { name: "Problems", path: "/dashboard/problems" },
    { name: "Quiz", path: "/dashboard/quiz" },
    { name: "Missions", path: "/dashboard/missions" },
    { name: "XP & Coins", path: "/dashboard/rewards" },
    { name: "Profile", path: "/dashboard/profile" },
];

const staffMenuItems = [
    { name: "Staff Dashboard", path: "/dashboard" },
    { name: "Review Content", path: "/dashboard/staff/content" },
    { name: "Manage Students", path: "/dashboard/staff/students" },
    { name: "Moderate Problems", path: "/dashboard/admin/problems" },
    { name: "Profile", path: "/dashboard/profile" },
];

const adminMenuItems = [
    { name: "Admin Dashboard", path: "/dashboard" },
    { name: "Manage Users", path: "/dashboard/admin/users" },
    { name: "Manage Problems", path: "/dashboard/admin/problems" },
    { name: "Create Problem", path: "/dashboard/admin/create-problem" },
    { name: "System Settings", path: "/dashboard/admin/settings" },
    { name: "Profile", path: "/dashboard/profile" },
];

function DashboardSidebar({ mobile = false, onClose }) {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));
    const role = storedUser?.role || "user";

    const menuItems =
        role === "admin"
            ? adminMenuItems
            : role === "staff"
                ? staffMenuItems
                : userMenuItems;

    const portalInfo =
        role === "admin"
            ? {
                label: "Admin Portal",
                title: "Control Panel",
                note: "Manage platform",
            }
            : role === "staff"
                ? {
                    label: "Staff Portal",
                    title: "Content Team",
                    note: "Support learners",
                }
                : {
                    label: "Player Portal",
                    title: "Arena Player",
                    note: "XP • Coins • Streak",
                };

    return (
        <aside
            className={`min-h-screen w-64 border-r border-theme bg-soft p-5 ${mobile ? "block" : "hidden lg:block"
                }`}
        >
            <div className="flex items-center justify-between">
                <Link to="/" className="text-xl font-black text-main">
                    Dev<span className="text-blue-400">Arena</span>
                </Link>

                {mobile && (
                    <button
                        onClick={onClose}
                        className="rounded-lg border border-theme px-3 py-1 text-muted"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="mt-8 rounded-2xl border border-theme bg-card p-4">
                <p className="text-sm text-muted">{portalInfo.label}</p>

                <h3 className="mt-1 text-xl font-black text-main">
                    {portalInfo.title}
                </h3>

                <p className="mt-2 text-xs text-blue-400">{portalInfo.note}</p>

                {role === "user" && (
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--border-color)]">
                        <div className="h-full w-[72%] rounded-full bg-blue-500" />
                    </div>
                )}
            </div>

            <nav className="mt-6 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/dashboard"}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `block rounded-xl px-4 py-3 text-sm transition ${isActive
                                ? "bg-blue-600 text-white"
                                : "text-muted hover:bg-card hover:text-blue-400"
                            }`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default DashboardSidebar;