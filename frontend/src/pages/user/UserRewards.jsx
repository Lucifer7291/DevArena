import { useEffect, useState } from "react";
import API_URL from "../../utils/api";
import { convertXP } from "../../utils/coins";
import { redeem } from "../../utils/rewards";

const rewards = [
    { id: 1, title: "Unlock React Course", cost: 300, type: "Course" },
    { id: 2, title: "Profile Badge", cost: 150, type: "Badge" },
    { id: 3, title: "XP Booster", cost: 200, type: "Boost" },
];

function UserRewards() {
    const [user, setUser] = useState(null);
    const [owned, setOwned] = useState([]);
    const [xpAmount, setXpAmount] = useState(100);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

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
                setOwned(data.ownedRewards || []);
            } catch (err) {
                setMessage(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // 🔥 XP → Coins
    const handleConvert = async () => {
        try {
            setMessage("");

            const data = await convertXP(Number(xpAmount));

            setUser((prev) => ({
                ...prev,
                xp: data.xp,
                coins: data.coins,
                level: data.level,
            }));

            setMessage(`${xpAmount} XP converted successfully!`);
        } catch (err) {
            setMessage(err.message);
        }
    };

    // 🔥 Coins → Reward
    const handleRedeem = async (item) => {
        try {
            setMessage("");

            const data = await redeem(item);

            setUser((prev) => ({
                ...prev,
                coins: data.coins,
            }));

            setOwned(data.ownedRewards);

            setMessage(`${item.title} unlocked! 🎉`);
        } catch (err) {
            setMessage(err.message);
        }
    };

    if (loading) {
        return <div className="text-muted">Loading rewards...</div>;
    }

    return (
        <div>
            <div className="mb-8">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    XP & COINS
                </p>

                <h1 className="mt-3 text-2xl font-black text-main">Rewards</h1>

                <p className="mt-2 text-muted">
                    Convert XP into coins and unlock rewards.
                </p>
            </div>

            {/* STATS */}
            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-theme bg-soft p-5">
                    <p className="text-sm text-muted">Total XP</p>
                    <h2 className="mt-2 text-2xl font-black text-main">{user.xp}</h2>
                </div>

                <div className="rounded-2xl border border-theme bg-soft p-5">
                    <p className="text-sm text-muted">Coins</p>
                    <h2 className="mt-2 text-2xl font-black text-main">{user.coins}</h2>
                </div>

                <div className="rounded-2xl border border-theme bg-soft p-5">
                    <p className="text-sm text-muted">Current Level</p>
                    <h2 className="mt-2 text-2xl font-black text-main">{user.level}</h2>
                </div>
            </div>

            {/* CONVERT */}
            <section className="mt-8 rounded-3xl border border-theme bg-soft p-6">
                <h2 className="text-xl font-bold text-main">Convert XP to Coins</h2>

                <p className="mt-2 text-sm text-muted">
                    Conversion rate: 10 XP = 1 coin
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <input
                        type="number"
                        min="10"
                        step="10"
                        value={xpAmount}
                        onChange={(e) => setXpAmount(e.target.value)}
                        className="rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none focus:border-blue-500"
                    />

                    <button
                        onClick={handleConvert}
                        className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
                    >
                        Convert
                    </button>
                </div>

                {message && <p className="mt-4 text-sm text-blue-400">{message}</p>}
            </section>

            {/* PROGRESS */}
            <section className="mt-8 rounded-3xl border border-theme bg-soft p-6">
                <h2 className="text-xl font-bold text-main">Level Progress</h2>

                <div className="mt-5">
                    <div className="mb-2 flex justify-between text-sm text-muted">
                        <span>
                            Level {user.level} → Level {user.level + 1}
                        </span>
                        <span>{progressPercent}%</span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-[var(--border-color)]">
                        <div
                            className="h-full rounded-full bg-blue-500"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>
            </section>

            {/* SHOP */}
            <section className="mt-8">
                <h2 className="text-xl font-bold text-main">Reward Shop</h2>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {rewards.map((item) => {
                        const isOwned = owned.some((r) => r.title === item.title);
                        const notEnough = user.coins < item.cost;

                        return (
                            <div
                                key={item.id}
                                className="rounded-2xl border border-theme bg-soft p-5"
                            >
                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                    {item.type}
                                </span>

                                <h3 className="mt-4 font-bold text-main">{item.title}</h3>

                                <p className="mt-2 text-sm text-muted">
                                    Cost: {item.cost} coins
                                </p>

                                <button
                                    onClick={() => handleRedeem(item)}
                                    disabled={isOwned || notEnough}
                                    className="mt-5 w-full rounded-xl border border-theme py-2 text-sm text-muted transition hover:border-blue-500 hover:text-blue-400 disabled:opacity-40"
                                >
                                    {isOwned
                                        ? "Owned"
                                        : notEnough
                                            ? "Not enough coins"
                                            : "Redeem"}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default UserRewards;