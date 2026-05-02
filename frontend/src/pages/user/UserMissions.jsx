const missions = [
    {
        id: 1,
        title: "Solve 2 Easy Problems",
        type: "Daily",
        reward: 50,
        progress: 50,
        status: "In Progress",
    },
    {
        id: 2,
        title: "Complete 1 Quiz",
        type: "Daily",
        reward: 40,
        progress: 0,
        status: "Pending",
    },
    {
        id: 3,
        title: "Read 1 Note",
        type: "Daily",
        reward: 25,
        progress: 100,
        status: "Completed",
    },
    {
        id: 4,
        title: "Finish 1 Course Chapter",
        type: "Weekly",
        reward: 120,
        progress: 30,
        status: "In Progress",
    },
];

function UserMissions() {
    return (
        <div>
            <div className="mb-8">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-400">
                    DAILY GRIND
                </p>
                <h1 className="mt-3 text-2xl font-black text-main">Missions</h1>
                <p className="mt-2 text-muted">
                    Complete missions, earn XP, and keep your streak alive.
                </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                {missions.map((mission) => (
                    <div
                        key={mission.id}
                        className="rounded-2xl border border-theme bg-soft p-5"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                    {mission.type}
                                </span>

                                <h2 className="mt-4 text-lg font-bold text-main">
                                    {mission.title}
                                </h2>

                                <p className="mt-1 text-sm text-muted">
                                    Reward: +{mission.reward} XP
                                </p>
                            </div>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${mission.status === "Completed"
                                        ? "bg-green-500/10 text-green-400"
                                        : mission.status === "In Progress"
                                            ? "bg-yellow-500/10 text-yellow-400"
                                            : "bg-card text-muted"
                                    }`}
                            >
                                {mission.status}
                            </span>
                        </div>

                        <div className="mt-5">
                            <div className="mb-2 flex justify-between text-xs text-muted">
                                <span>Progress</span>
                                <span>{mission.progress}%</span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-[var(--border-color)]">
                                <div
                                    className="h-full rounded-full bg-blue-500"
                                    style={{ width: `${mission.progress}%` }}
                                />
                            </div>
                        </div>

                        <button className="mt-5 rounded-xl border border-theme px-4 py-2 text-sm text-muted transition hover:border-blue-500 hover:text-blue-400">
                            {mission.status === "Completed" ? "Claimed" : "Continue"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserMissions;