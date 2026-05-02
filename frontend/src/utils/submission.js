import API_URL from "./api";

export const saveSubmission = async (payload) => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/submissions`, {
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

export const getMySubmissions = async () => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/submissions/me`, {
        headers: {
            Authorization: `Bearer ${storedUser.token}`,
        },
    });

    return res.json();
};