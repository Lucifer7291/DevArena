import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const notesData = [
    {
        id: 1,
        title: "HTML Basics",
        category: "Frontend",
        readTime: "4 min read",
        level: "Beginner",
        content:
            "HTML is the structure of web pages. It uses tags like div, p, h1 etc.",
    },
    {
        id: 2,
        title: "CSS Flexbox",
        category: "Frontend",
        readTime: "6 min read",
        level: "Beginner",
        content:
            "Flexbox helps in layout design. Use display flex and align items easily.",
    },
    {
        id: 3,
        title: "JavaScript Variables",
        category: "JavaScript",
        readTime: "5 min read",
        level: "Beginner",
        content:
            "Use let, const, var to store data. const is preferred for fixed values.",
    },
    {
        id: 4,
        title: "Binary Search",
        category: "DSA",
        readTime: "7 min read",
        level: "Intermediate",
        content:
            "Binary search works on sorted arrays and divides the search space in half.",
    },
    {
        id: 5,
        title: "React useState",
        category: "React",
        readTime: "5 min read",
        level: "Intermediate",
        content:
            "useState is a hook to manage state in functional components.",
    },
];

const categories = ["All", "Frontend", "JavaScript", "DSA", "React"];

function Notes() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = notesData.filter((note) => {
        const query = search.toLowerCase().trim();

        const matchesSearch =
            query === "" ||
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query) ||
            note.category.toLowerCase().includes(query) ||
            note.level.toLowerCase().includes(query) ||
            note.readTime.toLowerCase().includes(query);

        const matchesCategory = category === "All" || note.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="mx-auto max-w-7xl px-4 py-20">
            <div className="mb-10 text-center">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    QUICK REVISION
                </p>

                <h1 className="mt-3 text-3xl font-black text-main md:text-5xl">
                    Notes Library
                </h1>

                <p className="mx-auto mt-3 max-w-2xl text-muted">
                    Short, clean, and beginner-friendly notes to revise important coding
                    topics faster.
                </p>
            </div>

            <div className="mb-8 rounded-3xl border border-theme bg-soft p-4">
                <input
                    type="text"
                    placeholder="Search title, category, level, or topic..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-theme bg-card px-4 py-3 text-main outline-none placeholder:text-muted focus:border-blue-500"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => setCategory(item)}
                            className={`rounded-xl px-4 py-2 text-sm transition ${category === item
                                    ? "bg-blue-600 text-white"
                                    : "bg-card text-muted hover:bg-blue-500/10 hover:text-blue-400"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((note, index) => (
                    <motion.div
                        key={note.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.04 }}
                        whileHover={{ y: -5 }}
                    >
                        <Link
                            to={`/notes/${note.id}`}
                            className="group block h-full rounded-3xl border border-theme bg-soft p-5 transition hover:border-blue-500/60"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                    {note.category}
                                </span>

                                <span className="text-xs text-muted">{note.readTime}</span>
                            </div>

                            <h2 className="mt-4 text-xl font-black text-main transition group-hover:text-blue-400">
                                {note.title}
                            </h2>

                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
                                {note.content}
                            </p>

                            <div className="mt-5 flex items-center justify-between border-t border-theme pt-4">
                                <span className="rounded-full bg-card px-3 py-1 text-xs text-muted">
                                    {note.level}
                                </span>

                                <span className="text-sm font-semibold text-blue-400">
                                    Read →
                                </span>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="mt-10 rounded-2xl border border-theme bg-soft p-8 text-center text-muted">
                    No notes found.
                </div>
            )}
        </div>
    );
}

export default Notes;