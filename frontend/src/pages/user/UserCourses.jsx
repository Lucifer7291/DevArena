import { Link } from "react-router-dom";

const myCourses = [
    {
        id: 1,
        title: "Web Development",
        progress: 65,
        lessons: 24,
    },
    {
        id: 2,
        title: "DSA",
        progress: 30,
        lessons: 40,
    },
    {
        id: 3,
        title: "React Development",
        progress: 80,
        lessons: 18,
    },
];

function UserCourses() {
    return (
        <div>
            {/* Heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-black text-main">
                    My Courses
                </h1>
                <p className="mt-2 text-muted">
                    Continue your learning journey
                </p>
            </div>

            {/* Courses */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {myCourses.map((course) => (
                    <div
                        key={course.id}
                        className="rounded-2xl border border-theme bg-soft p-5"
                    >
                        <h2 className="text-lg font-bold text-main">
                            {course.title}
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            {course.lessons} lessons
                        </p>

                        {/* Progress */}
                        <div className="mt-4">
                            <div className="flex justify-between text-xs text-muted mb-1">
                                <span>Progress</span>
                                <span>{course.progress}%</span>
                            </div>

                            <div className="h-2 rounded-full bg-[var(--border-color)] overflow-hidden">
                                <div
                                    className="h-full bg-blue-500"
                                    style={{ width: `${course.progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Button */}
                        <Link
                            to={`/courses/${course.id}`}
                            className="mt-5 block text-center rounded-xl bg-blue-600 py-2 text-sm text-white hover:bg-blue-500"
                        >
                            Continue
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserCourses;