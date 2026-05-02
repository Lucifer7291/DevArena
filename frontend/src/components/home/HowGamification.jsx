import { motion } from "framer-motion";

const steps = [
    { title: "Learn", text: "Start with courses, notes, and guided roadmaps.", badge: "01" },
    { title: "Practice", text: "Solve problems, quizzes, and build mini projects.", badge: "02" },
    { title: "Compete", text: "Earn XP, climb ranks, and complete daily missions.", badge: "03" },
];

function HowGamification() {
    return (
        <section className="relative overflow-hidden border-t border-theme py-20">

            {/* Glow */}
            <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />
            <div className="absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4">

                {/* Heading */}
                <div className="text-center">
                    <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                        HOW IT WORKS
                    </p>

                    <h2 className="mt-3 text-3xl font-black text-main md:text-4xl">
                        Train like a player. Grow like a developer.
                    </h2>
                </div>

                {/* Steps */}
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="rounded-2xl border border-theme bg-soft p-6"
                        >
                            <span className="text-sm font-black text-blue-400">
                                {step.badge}
                            </span>

                            <h3 className="mt-4 text-xl font-bold text-main">
                                {step.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-muted">
                                {step.text}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* XP System */}
                <div className="mt-16 grid items-center gap-8 rounded-3xl border border-theme bg-soft p-6 md:grid-cols-2 md:p-8">

                    {/* Left */}
                    <div>
                        <p className="text-sm font-semibold tracking-[0.25em] text-purple-400">
                            XP SYSTEM
                        </p>

                        <h2 className="mt-3 text-3xl font-black text-main">
                            Every challenge moves you forward.
                        </h2>

                        <p className="mt-4 text-muted">
                            Complete missions, solve problems, earn XP, collect coins, and unlock higher levels.
                        </p>
                    </div>

                    {/* Right Card */}
                    <div className="rounded-3xl border border-blue-500/20 bg-main/60 p-6 shadow-xl shadow-blue-500/10">

                        {/* Top */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted">Current Level</p>
                                <h3 className="text-2xl font-black text-main">Level 12 Coder</h3>
                            </div>

                            <div className="rounded-2xl bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-400">
                                8,420 XP
                            </div>
                        </div>

                        {/* Progress */}
                        <div className="mt-6">
                            <div className="mb-2 flex justify-between text-sm text-muted">
                                <span>Progress to Level 13</span>
                                <span>72%</span>
                            </div>

                            <div className="h-3 overflow-hidden rounded-full bg-[var(--border-color)]">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "72%" }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8 }}
                                    className="h-full rounded-full bg-blue-500"
                                />
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                            <div className="rounded-2xl bg-card p-4">
                                <p className="text-xl font-black text-main">🔥 9</p>
                                <p className="mt-1 text-xs text-muted">Streak</p>
                            </div>

                            <div className="rounded-2xl bg-card p-4">
                                <p className="text-xl font-black text-main">🪙 320</p>
                                <p className="mt-1 text-xs text-muted">Coins</p>
                            </div>

                            <div className="rounded-2xl bg-card p-4">
                                <p className="text-xl font-black text-main">🏆 #14</p>
                                <p className="mt-1 text-xs text-muted">Rank</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

export default HowGamification;