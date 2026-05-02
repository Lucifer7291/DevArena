import { Link, useParams } from "react-router-dom";

const roadmaps = [
    {
        id: 1,
        title: "Frontend Developer",
        steps: [
            "HTML Basics",
            "CSS Fundamentals",
            "Flexbox & Grid",
            "JavaScript Basics",
            "DOM Manipulation",
            "Git & GitHub",
            "React Basics",
            "Routing",
            "State Management",
            "Projects",
        ],
    },
    {
        id: 2,
        title: "Backend Developer",
        steps: [
            "Node.js Basics",
            "Express.js",
            "REST APIs",
            "Databases (MongoDB)",
            "Authentication",
            "Security",
            "Deployment",
        ],
    },
];

function RoadmapDetails() {
    const { id } = useParams();
    const roadmap = roadmaps.find((r) => r.id === Number(id));

    if (!roadmap) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-20">
                <h1 className="text-3xl font-black text-main">Roadmap not found</h1>
                <Link to="/roadmaps" className="mt-4 inline-block text-blue-400">
                    Back to Roadmaps
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-4 py-10">

            {/* Back */}
            <Link to="/roadmaps" className="text-sm text-blue-400">
                ← Back to Roadmaps
            </Link>

            {/* Title */}
            <h1 className="mt-6 text-3xl md:text-5xl font-black text-main text-center">
                {roadmap.title}
            </h1>

            <p className="mt-3 text-center text-muted">
                Follow each step and master the path
            </p>

            {/* Steps */}
            <div className="mt-12 relative">

                {/* Vertical Line */}
                <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-[var(--border-color)]" />

                <div className="space-y-8">

                    {roadmap.steps.map((step, index) => (
                        <div key={index} className="relative flex items-start gap-6">

                            {/* Dot */}
                            <div className="z-10 mt-1 h-10 w-10 flex items-center justify-center rounded-full bg-blue-500 text-white font-bold">
                                {index + 1}
                            </div>

                            {/* Content */}
                            <div className="flex-1 rounded-2xl border border-theme bg-soft p-5 hover:border-blue-500/50 transition cursor-pointer">
                                <h3 className="font-bold text-main">
                                    {step}
                                </h3>

                                <p className="mt-1 text-sm text-muted">
                                    Learn and complete this step before moving forward.
                                </p>
                            </div>

                        </div>
                    ))}

                </div>
            </div>

        </div>
    );
}

export default RoadmapDetails;