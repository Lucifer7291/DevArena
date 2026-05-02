import { Link } from "react-router-dom";

const quizTopics = [
    { id: 1, title: "HTML Basics", questions: 10, level: "Beginner" },
    { id: 2, title: "CSS & Flexbox", questions: 12, level: "Beginner" },
    { id: 3, title: "JavaScript", questions: 15, level: "Intermediate" },
    { id: 4, title: "DSA Basics", questions: 20, level: "Intermediate" },
    { id: 5, title: "React", questions: 10, level: "Intermediate" },
];

function Quiz() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-20">

            {/* Heading */}
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-5xl font-black text-main">
                    Quiz Arena
                </h1>
                <p className="mt-3 text-muted">
                    Choose a topic and test your knowledge
                </p>
            </div>

            {/* Topics Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {quizTopics.map((quiz) => (
                    <Link
                        key={quiz.id}
                        to={`/dashboard/quiz/${quiz.id}`}
                        className="rounded-2xl border border-theme bg-soft p-6 hover:border-blue-500/50 transition"
                    >
                        <h2 className="text-xl font-bold text-main">
                            {quiz.title}
                        </h2>

                        <p className="mt-2 text-sm text-muted">
                            {quiz.level} • {quiz.questions} questions
                        </p>

                        <div className="mt-4 text-blue-400 text-sm">
                            Start Quiz →
                        </div>
                    </Link>
                ))}

            </div>

        </div>
    );
}

export default Quiz;