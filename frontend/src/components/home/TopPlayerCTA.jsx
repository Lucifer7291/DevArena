import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function TopPlayerCTA({ player }) {
    // fallback (no data yet)
    if (!player) {
        return (
            <section className="border-t border-theme py-20 text-center text-muted">
                Loading top player...
            </section>
        );
    }

    return (
        <section className="relative overflow-hidden border-t border-theme py-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.14),transparent_45%)]" />

            <div className="relative mx-auto max-w-7xl px-4">
                <div className="grid gap-8 md:grid-cols-2">

                    {/* LEFT: TOP PLAYER */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-3xl border border-theme bg-soft p-6 md:p-8"
                    >
                        <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                            TOP PLAYER
                        </p>

                        <div className="mt-6 rounded-3xl border border-blue-500/30 bg-blue-500/10 p-6">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm text-blue-400">Current Champion</p>

                                    <h2 className="mt-2 text-3xl font-black text-main">
                                        {player.name}
                                    </h2>

                                    <p className="mt-2 text-muted">
                                        {player.xp.toLocaleString()} XP • Level {player.level}
                                    </p>
                                </div>

                                <div className="grid h-20 w-20 place-items-center rounded-3xl bg-card text-4xl">
                                    👑
                                </div>
                            </div>
                        </div>

                        {/* Top 3 mini preview */}
                        <div className="mt-5 text-sm text-muted">
                            #1 in the arena right now 🔥
                        </div>
                    </motion.div>

                    {/* RIGHT: CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.08 }}
                        className="flex flex-col justify-center rounded-3xl border border-theme bg-soft p-6 md:p-8"
                    >
                        <p className="text-sm font-semibold tracking-[0.25em] text-purple-400">
                            JOIN THE ARENA
                        </p>

                        <h2 className="mt-4 text-3xl font-black text-main md:text-5xl">
                            Ready to beat {player.name}?
                        </h2>

                        <p className="mt-4 max-w-xl text-muted">
                            Start learning, complete missions, solve problems, earn XP, and climb above the champion.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                to="/register"
                                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
                            >
                                Join DevArena
                            </Link>

                            <Link
                                to="/leaderboard"
                                className="rounded-xl border border-theme px-6 py-3 text-main transition hover:border-blue-500 hover:text-blue-400"
                            >
                                View Leaderboard
                            </Link>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default TopPlayerCTA;