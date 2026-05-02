import { useEffect, useState } from "react";

function ThemeToggle() {
    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        const savedTheme = localStorage.getItem("devarena-theme") || "dark";
        setTheme(savedTheme);

        if (savedTheme === "light") {
            document.documentElement.classList.add("light");
        } else {
            document.documentElement.classList.remove("light");
        }
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        localStorage.setItem("devarena-theme", nextTheme);

        if (nextTheme === "light") {
            document.documentElement.classList.add("light");
        } else {
            document.documentElement.classList.remove("light");
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className="rounded-lg border border-theme px-3 py-2 text-sm text-muted transition hover:border-blue-500 hover:text-blue-400"
        >
            {theme === "dark" ? "☀️" : "🌙"}
        </button>
    );
}

export default ThemeToggle;