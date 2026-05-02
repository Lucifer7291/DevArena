import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API_URL from "../../utils/api";
import { unlockCourse } from "../../utils/course";

const courses = [
    {
        id: 1,
        title: "Web Development",
        level: "Beginner",
        lessons: 24,
        duration: "6 weeks",
        cost: 200,
        description:
            "Learn HTML, CSS, JavaScript, responsive layouts, and build real projects step by step.",
        chapters: [
            "Introduction to Web",
            "HTML Basics",
            "CSS Styling",
            "JavaScript Fundamentals",
            "Responsive Design",
            "Mini Project",
        ],
    },
    {
        id: 2,
        title: "Data Structures & Algorithms",
        level: "Intermediate",
        lessons: 40,
        duration: "10 weeks",
        cost: 300,
        description:
            "Master arrays, strings, trees, graphs, and problem-solving techniques.",
        chapters: [
            "Complexity Analysis",
            "Arrays & Strings",
            "Linked Lists",
            "Stacks & Queues",
            "Trees",
            "Graphs",
        ],
    },
];

function CourseDetails() {
    const { id } = useParams();
    const course = courses.find((c) => c.id === Number(id));

    const [user, setUser] = useState(null);
    const [unlocked, setUnlocked] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

                const res = await fetch(`${API_URL}/api/user/profile`, {
                    headers: {
                        Authorization: `Bearer ${storedUser.token}`,
                    },
                });

                const data = await res.json();

                setUser(data);

                const isUnlocked = data.unlockedCourses?.some(
                    (c) => c.courseId === String(course.id)
                );

                setUnlocked(isUnlocked);
            } catch (err) {
                console.error(err.message);
            }
        };

        fetchUser();
    }, [course.id]);

    const handleUnlock = async () => {
        try {
            const data = await unlockCourse({
                courseId: String(course.id),
                cost: course.cost,
            });

            setUser((prev) => ({
                ...prev,
                coins: data.coins,
            }));

            setUnlocked(true);
            setMessage("Course unlocked successfully 🎉");
        } catch (err) {
            setMessage(err.message);
        }
    };

    if (!course) {
        return (
            <div className="mx-auto max-w-7xl px-4 py-20">
                <h1 className="text-3xl font-black text-main">Course not found</h1>
                <Link to="/courses" className="mt-4 inline-block text-blue-400">
                    Back to Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 py-10">
            <Link to="/courses" className="text-sm text-blue-400">
                ← Back to Courses
            </Link>

            {/* HERO */}
            <div className="mt-6 rounded-3xl border border-theme bg-soft p-6 md:p-8">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    COURSE
                </p>

                <h1 className="mt-3 text-3xl font-black text-main md:text-5xl">
                    {course.title}
                </h1>

                <p className="mt-4 max-w-3xl text-muted">
                    {course.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <span className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-xl text-sm">
                        {course.level}
                    </span>
                    <span className="bg-card text-muted px-4 py-2 rounded-xl text-sm">
                        {course.lessons} lessons
                    </span>
                    <span className="bg-card text-muted px-4 py-2 rounded-xl text-sm">
                        {course.duration}
                    </span>
                </div>

                {/* 🔥 LOCK / UNLOCK */}
                {!unlocked && (
                    <div className="mt-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4">
                        <p className="text-sm text-yellow-400">
                            🔒 Locked — Unlock for {course.cost} coins
                        </p>

                        <button
                            onClick={handleUnlock}
                            className="mt-3 rounded-xl bg-yellow-500 px-5 py-2 text-black font-semibold"
                        >
                            Unlock Course
                        </button>

                        {message && <p className="mt-2 text-sm text-yellow-400">{message}</p>}
                    </div>
                )}
            </div>

            {/* MAIN */}
            <div className="mt-8 grid gap-6 lg:grid-cols-3">

                {/* LEFT */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-2xl font-black text-main">Chapters</h2>

                    {!unlocked ? (
                        <div className="text-muted">Unlock course to view chapters</div>
                    ) : (
                        course.chapters.map((chapter, index) => (
                            <div
                                key={chapter}
                                className="flex items-center justify-between rounded-2xl border border-theme bg-soft p-5"
                            >
                                <div>
                                    <p className="text-sm text-muted">
                                        Chapter {index + 1}
                                    </p>
                                    <h3 className="font-bold text-main mt-1">
                                        {chapter}
                                    </h3>
                                </div>

                                <button className="text-blue-400">Start →</button>
                            </div>
                        ))
                    )}
                </div>

                {/* RIGHT */}
                <div className="rounded-3xl border border-theme bg-soft p-6 h-fit">
                    <h2 className="text-xl font-bold text-main">Course Info</h2>

                    <div className="mt-5 space-y-4 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted">Level</span>
                            <span>{course.level}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-muted">Lessons</span>
                            <span>{course.lessons}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-muted">Duration</span>
                            <span>{course.duration}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-muted">XP Reward</span>
                            <span className="text-blue-400">+1200 XP</span>
                        </div>
                    </div>

                    {unlocked && (
                        <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-white">
                            Continue Learning
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}

export default CourseDetails;