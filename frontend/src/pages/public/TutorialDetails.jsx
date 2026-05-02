import { Link, useParams } from "react-router-dom";

const tutorials = [
    {
        id: 1,
        title: "How to start Web Development",
        category: "Frontend",
        duration: "12 min",
        level: "Beginner",
        intro:
            "Web development starts with understanding how websites are structured, styled, and made interactive.",
        sections: [
            "What is Web Development?",
            "Frontend vs Backend",
            "Tools you need",
            "Learning order",
            "Mini practice task",
        ],
    },
    {
        id: 2,
        title: "JavaScript DOM Explained",
        category: "JavaScript",
        duration: "18 min",
        level: "Beginner",
        intro:
            "The DOM lets JavaScript read, change, and react to HTML elements on a page.",
        sections: [
            "What is DOM?",
            "Selecting elements",
            "Changing text and style",
            "Handling events",
            "Practice example",
        ],
    },
    {
        id: 3,
        title: "React Components Basics",
        category: "React",
        duration: "15 min",
        level: "Intermediate",
        intro:
            "React components help you split UI into reusable building blocks.",
        sections: [
            "What is a component?",
            "Props",
            "State basics",
            "Component structure",
            "Reusable UI practice",
        ],
    },
    {
        id: 4,
        title: "Binary Search Tutorial",
        category: "DSA",
        duration: "10 min",
        level: "Intermediate",
        intro:
            "Binary search is a fast searching technique used on sorted data.",
        sections: [
            "Why binary search?",
            "Sorted array condition",
            "Low, mid, high logic",
            "Dry run example",
            "Common mistakes",
        ],
    },
];

function TutorialDetails() {
    const { id } = useParams();
    const tutorial = tutorials.find((item) => item.id === Number(id));

    if (!tutorial) {
        return (
            <div className="mx-auto max-w-5xl px-4 py-20">
                <h1 className="text-3xl font-black text-main">Tutorial not found</h1>

                <Link to="/tutorials" className="mt-4 inline-block text-blue-400">
                    Back to Tutorials
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-10">
            <Link to="/tutorials" className="text-sm text-blue-400">
                ← Back to Tutorials
            </Link>

            <section className="mt-6 rounded-3xl border border-theme bg-soft p-6 md:p-8">
                <div className="flex flex-wrap gap-3">
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                        {tutorial.category}
                    </span>

                    <span className="rounded-full bg-card px-3 py-1 text-xs text-muted">
                        {tutorial.level}
                    </span>

                    <span className="rounded-full bg-card px-3 py-1 text-xs text-muted">
                        {tutorial.duration}
                    </span>
                </div>

                <h1 className="mt-5 text-3xl font-black text-main md:text-5xl">
                    {tutorial.title}
                </h1>

                <p className="mt-4 max-w-3xl leading-7 text-muted">
                    {tutorial.intro}
                </p>
            </section>

            <section className="mt-8 rounded-3xl border border-theme bg-soft p-6 md:p-8">
                <h2 className="text-2xl font-black text-main">Tutorial Sections</h2>

                <div className="mt-5 space-y-3">
                    {tutorial.sections.map((section, index) => (
                        <div
                            key={section}
                            className="flex items-center gap-4 rounded-2xl border border-theme bg-card p-4"
                        >
                            <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500/10 text-sm font-bold text-blue-400">
                                {index + 1}
                            </div>

                            <div>
                                <h3 className="font-bold text-main">{section}</h3>
                                <p className="mt-1 text-sm text-muted">
                                    Learn this part step-by-step with examples.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default TutorialDetails;