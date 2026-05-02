import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const courses = [
    {
        id: 1,
        title: "Web Development",
        level: "Beginner",
        lessons: 24,
        duration: "6 weeks",
        xp: 1200,
        students: "2.4K",
        projects: 4,
        icon: "🌐",
        color: "from-blue-500 to-cyan-500",
        desc: "HTML, CSS, JavaScript, layouts, responsive design and mini projects.",
    },
    {
        id: 2,
        title: "DSA",
        level: "Intermediate",
        lessons: 40,
        duration: "10 weeks",
        xp: 2200,
        students: "3.1K",
        projects: 2,
        icon: "🧠",
        color: "from-purple-500 to-pink-500",
        desc: "Arrays, strings, stacks, queues, trees, graphs and problem patterns.",
    },
    {
        id: 3,
        title: "Competitive Programming",
        level: "Advanced",
        lessons: 30,
        duration: "8 weeks",
        xp: 3000,
        students: "1.6K",
        projects: 1,
        icon: "⚔️",
        color: "from-orange-500 to-red-500",
        desc: "Speed, logic, optimization, contests and ranking battle practice.",
    },
    {
        id: 4,
        title: "JavaScript Mastery",
        level: "Beginner",
        lessons: 20,
        duration: "5 weeks",
        xp: 1400,
        students: "2.8K",
        projects: 5,
        icon: "⚡",
        color: "from-yellow-500 to-orange-500",
        desc: "Core JS, DOM, ES6, async, functions, objects and browser logic.",
    },
    {
        id: 5,
        title: "React Development",
        level: "Intermediate",
        lessons: 18,
        duration: "5 weeks",
        xp: 1800,
        students: "2.2K",
        projects: 4,
        icon: "⚛️",
        color: "from-cyan-500 to-blue-500",
        desc: "Components, hooks, routing, layouts, state and modern React UI.",
    },
    {
        id: 6,
        title: "Backend Development",
        level: "Intermediate",
        lessons: 28,
        duration: "7 weeks",
        xp: 2100,
        students: "1.9K",
        projects: 3,
        icon: "🛠️",
        color: "from-green-500 to-emerald-500",
        desc: "APIs, auth, databases, server logic and backend architecture.",
    },
];

function Courses() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-20">
            <div className="mb-12 text-center">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    LEARNING PATHS
                </p>
                <h1 className="mt-3 text-3xl font-black text-main md:text-5xl">
                    Choose your training path
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-muted">
                    Learn lessons, complete projects, earn XP, and rise through DevArena.
                </p>
            </div>

            <div className="grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course, index) => (
                    <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -6 }}
                        className="mx-auto w-full max-w-[290px]"
                    >
                        <Link
                            to={`/courses/${course.id}`}
                            className="group flex min-h-[430px] flex-col overflow-hidden rounded-3xl border border-theme bg-soft transition hover:border-blue-500/60"
                        >
                            <div className={`relative h-28 bg-gradient-to-r ${course.color}`}>
                                <div className="absolute left-5 top-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-3xl backdrop-blur">
                                    {course.icon}
                                </div>

                                <div className="absolute right-4 top-4 rounded-full bg-black/25 px-3 py-1 text-xs font-bold text-white">
                                    +{course.xp} XP
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex flex-wrap gap-2">
                                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                        {course.level}
                                    </span>
                                    <span className="rounded-full bg-card px-3 py-1 text-xs text-muted">
                                        {course.duration}
                                    </span>
                                </div>

                                <h2 className="mt-4 text-xl font-black text-main transition group-hover:text-blue-400">
                                    {course.title}
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-muted">
                                    {course.desc}
                                </p>

                                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                                    <div className="rounded-2xl bg-card p-3">
                                        <p className="text-xs text-muted">Lessons</p>
                                        <p className="mt-1 font-bold text-main">{course.lessons}</p>
                                    </div>
                                    <div className="rounded-2xl bg-card p-3">
                                        <p className="text-xs text-muted">Projects</p>
                                        <p className="mt-1 font-bold text-main">{course.projects}</p>
                                    </div>
                                    <div className="rounded-2xl bg-card p-3">
                                        <p className="text-xs text-muted">Students</p>
                                        <p className="mt-1 font-bold text-main">{course.students}</p>
                                    </div>
                                    <div className="rounded-2xl bg-card p-3">
                                        <p className="text-xs text-muted">Reward</p>
                                        <p className="mt-1 font-bold text-main">{course.xp} XP</p>
                                    </div>
                                </div>

                                <div className="mt-auto flex items-center justify-between pt-5">
                                    <span className="text-sm font-semibold text-blue-400">
                                        View Course
                                    </span>
                                    <span className="text-blue-400">→</span>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default Courses;