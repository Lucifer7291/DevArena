import API_URL from "./api";

export const addXP = async (amount) => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    if (!storedUser?.token) {
        throw new Error("User not logged in");
    }

    const res = await fetch(`${API_URL}/api/user/add-xp`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedUser.token}`,
        },
        body: JSON.stringify({ xp: amount }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to add XP");
    }

    return data;
};