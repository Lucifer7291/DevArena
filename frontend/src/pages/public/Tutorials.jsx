import { Link } from "react-router-dom";

const tutorials = [
    {
        id: 1,
        title: "How to start Web Development",
        category: "Frontend",
        duration: "12 min",
        level: "Beginner",
        desc: "Understand the first steps, tools, and learning order for web development.",
    },
    {
        id: 2,
        title: "JavaScript DOM Explained",
        category: "JavaScript",
        duration: "18 min",
        level: "Beginner",
        desc: "Learn how JavaScript interacts with HTML elements using DOM.",
    },
    {
        id: 3,
        title: "React Components Basics",
        category: "React",
        duration: "15 min",
        level: "Intermediate",
        desc: "Learn how components work and how to structure reusable UI.",
    },
    {
        id: 4,
        title: "Binary Search Tutorial",
        category: "DSA",
        duration: "10 min",
        level: "Intermediate",
        desc: "Understand binary search with simple logic and examples.",
    },
];

function Tutorials() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-20">
            <div className="mb-10 text-center">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    GUIDED LEARNING
                </p>

                <h1 className="mt-3 text-3xl font-black text-main md:text-5xl">
                    Tutorials
                </h1>

                <p className="mx-auto mt-3 max-w-2xl text-muted">
                    Learn concepts through focused step-by-step tutorials.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {tutorials.map((tutorial) => (
                    <Link
                        key={tutorial.id}
                        to={`/tutorials/${tutorial.id}`}
                        className="group rounded-3xl border border-theme bg-soft p-6 transition hover:border-blue-500/60"
                    >
                        <div className="flex items-center justify-between">
                            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                {tutorial.category}
                            </span>

                            <span className="text-xs text-muted">{tutorial.duration}</span>
                        </div>

                        <h2 className="mt-4 text-xl font-black text-main group-hover:text-blue-400">
                            {tutorial.title}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-muted">
                            {tutorial.desc}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-theme pt-4">
                            <span className="rounded-full bg-card px-3 py-1 text-xs text-muted">
                                {tutorial.level}
                            </span>

                            <span className="text-sm font-semibold text-blue-400">
                                Start →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Tutorials;