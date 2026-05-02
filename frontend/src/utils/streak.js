import API_URL from "./api";

export const claimStreak = async () => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/user/streak`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${storedUser.token}`,
        },
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};