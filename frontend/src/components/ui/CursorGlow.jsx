import { useEffect, useRef } from "react";

function CursorGlow() {
    const glowRef = useRef(null);

    useEffect(() => {
        const move = (e) => {
            if (glowRef.current) {
                glowRef.current.style.background = `radial-gradient(150px at ${e.clientX}px ${e.clientY}px, rgba(59,130,246,0.15), transparent 70%)`;
            }
        };

        window.addEventListener("mousemove", move);

        return () => window.removeEventListener("mousemove", move);
    }, []);

    return (
        <div
            ref={glowRef}
            className="pointer-events-none fixed inset-0 z-40 transition duration-75"
        />
    );
}

export default CursorGlow;