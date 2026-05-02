import { useEffect, useState } from "react";
import API_URL from "../../utils/api";
import { addXP } from "../../utils/xp";
import { claimStreak } from "../../utils/streak";

function UserDashboard() {
    const [user, setUser] = useState(null);
    const [rank, setRank] = useState(null);
    const [missions, setMissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [streakMsg, setStreakMsg] = useState("");

    const progress = user ? user.xp % 1000 : 0;
    const progressPercent = Math.floor((progress / 1000) * 100);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

                const res = await fetch(`${API_URL}/api/user/profile`, {
                    headers: {
                        Authorization: `Bearer ${storedUser.token}`,
                    },
                });

                const data = await res.json();

                if (!res.ok) throw new Error(data.message);

                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    useEffect(() => {
        const fetchRank = async () => {
            try {
                const res = await fetch(`${API_URL}/api/user/leaderboard`);
                const data = await res.json();

                if (!res.ok) return;

                const userIndex = data.findIndex((item) => item._id === user._id);

                if (userIndex !== -1) {
                    setRank(userIndex + 1);
                }
            } catch (err) {
                console.error("Rank error:", err.message);
            }
        };

        if (user) fetchRank();
    }, [user]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("devarena-missions"));

        if (saved) {
            setMissions(saved);
        } else {
            setMissions([
                { id: 1, title: "Solve 2 problems", xp: 50, progress: 0, target: 2, claimed: false },
                { id: 2, title: "Complete 1 quiz", xp: 50, progress: 0, target: 1, claimed: false },
                { id: 3, title: "Read 1 note", xp: 30, progress: 0, target: 1, claimed: false },
            ]);
        }
    }, []);

    useEffect(() => {
        if (missions.length > 0) {
            localStorage.setItem("devarena-missions", JSON.stringify(missions));
        }
    }, [missions]);

    const handleClaim = async (id) => {
        const mission = missions.find((m) => m.id === id);

        if (!mission || mission.claimed || mission.progress < mission.target) return;

        try {
            await addXP(mission.xp);

            setMissions((prev) =>
                prev.map((m) =>
                    m.id === id ? { ...m, claimed: true } : m
                )
            );

            setUser((prev) => ({
                ...prev,
                xp: prev.xp + mission.xp,
                level: Math.floor((prev.xp + mission.xp) / 1000) + 1,
            }));
        } catch (err) {
            console.error(err.message);
        }
    };

    // 🔥 STREAK CLAIM
    const handleStreak = async () => {
        try {
            const data = await claimStreak();

            setUser((prev) => ({
                ...prev,
                xp: data.xp,
                level: data.level,
                streak: data.streak,
            }));

            setStreakMsg(`🔥 +${data.rewardXP} XP | Streak: ${data.streak} days`);
        } catch (err) {
            setStreakMsg(err.message);
        }
    };

    if (loading) return <div className="text-muted">Loading dashboard...</div>;

    if (error) {
        return (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-400">
                {error}
            </div>
        );
    }

    const stats = [
        { label: "Level", value: user.level },
        { label: "XP", value: user.xp },
        { label: "Coins", value: user.coins },
        { label: "Rank", value: rank ? `#${rank}` : "—" },
    ];

    return (
        <div>
            {/* HEADER */}
            <div className="mb-8">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    OVERVIEW
                </p>

                <h1 className="mt-3 text-3xl font-black text-main">
                    Welcome back, {user.name}
                </h1>

                <p className="mt-2 text-muted">
                    Track your progress, missions, XP, and learning activity.
                </p>
            </div>

            {/* STATS */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-theme bg-soft p-5">
                        <p className="text-sm text-muted">{item.label}</p>
                        <h2 className="mt-2 text-2xl font-black text-main">{item.value}</h2>
                    </div>
                ))}
            </div>

            {/* 🔥 STREAK CARD */}
            <div className="mt-8">
                <div className="rounded-3xl border border-orange-500/30 bg-orange-500/10 p-6">
                    <h2 className="text-xl font-bold text-main">🔥 Daily Streak</h2>

                    <p className="mt-2 text-sm text-muted">
                        Current streak: {user.streak || 0} days
                    </p>

                    <button
                        onClick={handleStreak}
                        className="mt-4 rounded-xl bg-orange-500 px-5 py-2 text-white hover:bg-orange-400"
                    >
                        Claim Today Reward
                    </button>

                    {streakMsg && (
                        <p className="mt-3 text-sm text-orange-400">{streakMsg}</p>
                    )}
                </div>
            </div>

            {/* GRID */}
            <div className="mt-8 grid gap-6 xl:grid-cols-2">
                {/* LEVEL */}
                <section className="rounded-3xl border border-theme bg-soft p-6">
                    <h2 className="text-xl font-bold text-main">Level Progress</h2>

                    <p className="mt-2 text-sm text-muted">
                        Progress to Level {user.level + 1}
                    </p>

                    <div className="mt-5 h-3 overflow-hidden rounded-full bg-[var(--border-color)]">
                        <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>

                    <p className="mt-3 text-sm text-muted">
                        {progressPercent}% completed
                    </p>
                </section>

                {/* MISSIONS */}
                <section className="rounded-3xl border border-theme bg-soft p-6">
                    <h2 className="text-xl font-bold text-main">Daily Missions</h2>

                    <div className="mt-5 space-y-3">
                        {missions.map((mission) => {
                            const completed = mission.progress >= mission.target;

                            return (
                                <div key={mission.id} className="rounded-2xl border border-theme bg-card p-4">
                                    <div className="flex items-center justify-between">
                                        <span>{mission.title}</span>

                                        {mission.claimed ? (
                                            <span className="text-green-400">Claimed</span>
                                        ) : completed ? (
                                            <button
                                                onClick={() => handleClaim(mission.id)}
                                                className="text-blue-400"
                                            >
                                                Claim +{mission.xp} XP
                                            </button>
                                        ) : (
                                            <span className="text-muted">
                                                {mission.progress}/{mission.target}
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-3 h-2 rounded-full bg-[var(--border-color)]">
                                        <div
                                            className="h-full bg-blue-500"
                                            style={{
                                                width: `${(mission.progress / mission.target) * 100}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
    );
}

export default UserDashboard;