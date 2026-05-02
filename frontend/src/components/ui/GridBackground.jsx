function GridBackground() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-main">

            {/* Grid lines */}
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage: `
            linear-gradient(to right, rgba(59,130,246,0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59,130,246,0.25) 1px, transparent 1px)
          `,
                    backgroundSize: "48px 48px",
                }}
            />

            {/* Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.22),transparent_55%)]" />

            {/* Theme overlay (important fix) */}
            <div className="absolute inset-0 bg-main/40" />

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[var(--bg-main)] to-transparent" />
        </div>
    );
}

export default GridBackground;