import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import GridBackground from "../ui/GridBackground";

function Hero() {
    return (
        <section className="relative overflow-hidden">
            <GridBackground />

            <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 py-28 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-4 text-sm tracking-wide text-blue-400"
                >
                    BUILD • COMPETE • RISE
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-main text-4xl font-bold leading-tight md:text-6xl"
                >
                    Enter the <span className="text-blue-500">DevArena</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-muted mt-6 max-w-2xl"
                >
                    Master coding through real-world challenges, missions, and competitive
                    battles. Learn faster. Compete smarter. Rise higher.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                    className="mt-8 flex flex-wrap justify-center gap-4"
                >
                    <Link
                        to="/register"
                        className="rounded-lg bg-blue-600 px-6 py-3 text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
                    >
                        Start Journey
                    </Link>

                    <Link
                        to="/problems"
                        className="rounded-lg border border-theme px-6 py-3 text-main transition hover:border-blue-500 hover:text-blue-400"
                    >
                        Solve Problems
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;