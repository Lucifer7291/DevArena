import API_URL from "./api";

export const unlockCourse = async (payload) => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/user/unlock-course`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedUser.token}`,
        },
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};