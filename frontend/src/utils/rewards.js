import API_URL from "./api";

export const redeem = async (item) => {
    const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

    const res = await fetch(`${API_URL}/api/user/redeem`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${storedUser.token}`,
        },
        body: JSON.stringify(item),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};