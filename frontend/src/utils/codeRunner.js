import API_URL from "./api";

export const runCode = async ({ language, version, code }) => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/code/run`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedUser.token}`,
        },
        body: JSON.stringify({ language, version, code }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Code execution failed");
    }

    return data;
};