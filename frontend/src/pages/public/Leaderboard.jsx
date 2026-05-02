import { useEffect, useState } from "react";
import API_URL from "../../utils/api";

function Leaderboard() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const res = await fetch(`${API_URL}/api/user/leaderboard`);
                const data = await res.json();

                if (!res.ok) throw new Error(data.message || "Failed to load leaderboard");

                setPlayers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    if (loading) return <div className="py-20 text-center text-muted">Loading leaderboard...</div>;

    if (error) {
        return (
            <div className="mx-auto max-w-4xl px-4 py-20">
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-400">
                    {error}
                </div>
            </div>
        );
    }

    const rankedPlayers = players.map((player, index) => ({
        ...player,
        rank: index + 1,
        badge: index === 0 ? "👑" : index === 1 ? "⚔️" : index === 2 ? "🔥" : "⭐",
    }));

    const topThree = rankedPlayers.slice(0, 3);
    const rest = rankedPlayers.slice(3);

    return (
        <div className="mx-auto max-w-6xl px-4 py-20">
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    ARENA RANKINGS
                </p>

                <h1 className="mt-3 text-3xl font-black text-main md:text-5xl">
                    Leaderboard
                </h1>

                <p className="mx-auto mt-3 max-w-2xl text-muted">
                    Compete with coders, earn XP, and climb the arena ranks.
                </p>
            </div>

            {rankedPlayers.length === 0 ? (
                <div className="rounded-3xl border border-theme bg-soft p-8 text-center text-muted">
                    No players yet.
                </div>
            ) : (
                <>
                    <div className="mb-10 grid gap-5 md:grid-cols-3">
                        {topThree.map((player) => (
                            <div
                                key={player._id}
                                className="rounded-3xl border border-theme bg-soft p-6 text-center"
                            >
                                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-500/10 text-3xl">
                                    {player.badge}
                                </div>

                                <p className="mt-4 text-sm font-bold text-blue-400">
                                    Rank #{player.rank}
                                </p>

                                <h2 className="mt-2 text-xl font-black text-main">
                                    {player.name}
                                </h2>

                                <p className="mt-2 text-sm text-muted">
                                    Level {player.level} • {player.xp.toLocaleString()} XP
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-3xl border border-theme bg-soft p-4">
                        <div className="hidden grid-cols-4 border-b border-theme px-4 pb-3 text-sm font-semibold text-muted md:grid">
                            <span>Rank</span>
                            <span>Player</span>
                            <span>Level</span>
                            <span>XP</span>
                        </div>

                        <div className="space-y-3 pt-3">
                            {rest.map((player) => (
                                <div
                                    key={player._id}
                                    className="grid gap-3 rounded-2xl border border-theme bg-card p-4 text-sm md:grid-cols-4"
                                >
                                    <span className="font-bold text-blue-400">#{player.rank}</span>
                                    <span className="font-semibold text-main">{player.name}</span>
                                    <span className="text-muted">Level {player.level}</span>
                                    <span className="text-muted">{player.xp.toLocaleString()} XP</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

export default Leaderboard;