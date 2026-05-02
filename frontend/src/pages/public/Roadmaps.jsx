import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const roadmaps = [
    {
        id: 1,
        title: "Frontend Developer",
        level: "Beginner → Advanced",
        steps: 12,
        progress: 40,
        icon: "🎨",
        color: "from-blue-500 to-cyan-500",
        desc: "HTML, CSS, JavaScript, React, UI/UX and modern frontend tools.",
    },
    {
        id: 2,
        title: "Backend Developer",
        level: "Intermediate",
        steps: 10,
        progress: 20,
        icon: "🛠️",
        color: "from-green-500 to-emerald-500",
        desc: "Node.js, APIs, databases, authentication and server architecture.",
    },
    {
        id: 3,
        title: "Full Stack Developer",
        level: "Advanced",
        steps: 16,
        progress: 10,
        icon: "🚀",
        color: "from-purple-500 to-pink-500",
        desc: "Frontend + Backend + DevOps + real-world projects.",
    },
    {
        id: 4,
        title: "DSA Mastery",
        level: "All Levels",
        steps: 20,
        progress: 30,
        icon: "🧠",
        color: "from-orange-500 to-red-500",
        desc: "Data structures, algorithms, patterns and problem solving.",
    },
];

function Roadmaps() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-20">

            {/* Heading */}
            <div className="text-center mb-12">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    ROADMAPS
                </p>

                <h1 className="mt-3 text-3xl md:text-5xl font-black text-main">
                    Your Learning Paths
                </h1>

                <p className="mt-4 text-muted max-w-2xl mx-auto">
                    Follow structured paths to master skills step-by-step and become industry ready.
                </p>
            </div>

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {roadmaps.map((roadmap, index) => (
                    <motion.div
                        key={roadmap.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Link
                            to={`/roadmaps/${roadmap.id}`}
                            className="group block rounded-3xl border border-theme bg-soft overflow-hidden transition hover:border-blue-500/60"
                        >

                            {/* Banner */}
                            <div className={`h-28 bg-gradient-to-r ${roadmap.color} flex items-center justify-between px-6`}>
                                <span className="text-3xl">{roadmap.icon}</span>
                                <span className="text-xs text-white font-semibold">
                                    {roadmap.steps} steps
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-6">

                                <h2 className="text-xl font-black text-main group-hover:text-blue-400">
                                    {roadmap.title}
                                </h2>

                                <p className="mt-2 text-sm text-muted">
                                    {roadmap.desc}
                                </p>

                                <div className="mt-4 text-xs text-muted">
                                    {roadmap.level}
                                </div>

                                {/* Progress */}
                                <div className="mt-5">
                                    <div className="flex justify-between text-xs text-muted mb-1">
                                        <span>Progress</span>
                                        <span>{roadmap.progress}%</span>
                                    </div>

                                    <div className="h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500"
                                            style={{ width: `${roadmap.progress}%` }}
                                        />
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="mt-5 text-sm text-blue-400">
                                    View Roadmap →
                                </div>

                            </div>

                        </Link>
                    </motion.div>
                ))}

            </div>

        </div>
    );
}

export default Roadmaps;