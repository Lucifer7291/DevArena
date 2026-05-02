export const updateMission = (type) => {
    const missions = JSON.parse(localStorage.getItem("devarena-missions")) || [];

    const updated = missions.map((m) => {
        if (type === "quiz" && m.title.includes("quiz")) {
            return { ...m, progress: Math.min(m.progress + 1, m.target) };
        }

        if (type === "problem" && m.title.includes("problem")) {
            return { ...m, progress: Math.min(m.progress + 1, m.target) };
        }

        if (type === "note" && m.title.includes("note")) {
            return { ...m, progress: Math.min(m.progress + 1, m.target) };
        }

        return m;
    });

    localStorage.setItem("devarena-missions", JSON.stringify(updated));
};