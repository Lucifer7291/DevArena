import { motion } from "framer-motion";

const stats = [
    { value: "10K+", label: "Players" },
    { value: "5K+", label: "Problems" },
    { value: "1K+", label: "Daily Battles" },
    { value: "50+", label: "Roadmaps" },
];

const features = [
    { title: "Coding Problems", desc: "Solve challenges from beginner to advanced level.", icon: "🎯" },
    { title: "Daily Missions", desc: "Complete small tasks and keep your streak alive.", icon: "⚔️" },
    { title: "XP & Coins", desc: "Earn XP, level up, and unlock rewards.", icon: "🪙" },
    { title: "Leaderboard", desc: "Compete with coders and climb the ranks.", icon: "🏆" },
    { title: "Roadmaps", desc: "Follow guided paths for web, DSA, hacking, and more.", icon: "🗺️" },
    { title: "Projects", desc: "Build real projects and improve your portfolio.", icon: "🚀" },
];

function StatsFeatures() {
    return (
        <section className="relative border-t border-theme py-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_55%)]" />

            <div className="relative mx-auto max-w-7xl px-4">

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {stats.map((item, index) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="rounded-2xl border border-theme bg-soft p-5 text-center shadow-lg shadow-blue-500/5"
                        >
                            <h3 className="text-2xl font-black text-main">
                                {item.value}
                            </h3>
                            <p className="mt-1 text-sm text-muted">
                                {item.label}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Heading */}
                <div className="mt-20 text-center">
                    <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                        TRAINING SYSTEM
                    </p>

                    <h2 className="mt-3 text-3xl font-black text-main md:text-4xl">
                        Everything you need to rise
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-muted">
                        Learn, practice, compete, and grow through a complete gamified coding system.
                    </p>
                </div>

                {/* Features */}
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: index * 0.06 }}
                            whileHover={{ y: -6 }}
                            className="group rounded-2xl border border-theme bg-soft p-6 transition hover:border-blue-500/60"
                        >
                            <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/10 text-2xl ring-1 ring-blue-500/20">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-bold text-main group-hover:text-blue-400">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-muted">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default StatsFeatures;