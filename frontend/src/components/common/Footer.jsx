import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-theme bg-main">
            <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Left */}
                <div className="text-center md:text-left">
                    <h2 className="text-lg font-bold text-main">
                        Dev<span className="text-blue-400">Arena</span>
                    </h2>

                    <p className="text-sm text-muted mt-1">
                        Build • Compete • Rise
                    </p>

                    {/* Socials */}
                    <div className="flex gap-4 mt-3 justify-center md:justify-start text-muted text-sm">
                        <span className="cursor-pointer transition hover:text-blue-400">
                            GitHub
                        </span>
                        <span className="cursor-pointer transition hover:text-blue-400">
                            LinkedIn
                        </span>
                        <span className="cursor-pointer transition hover:text-blue-400">
                            Twitter
                        </span>
                        <span className="cursor-pointer transition hover:text-blue-400">
                            Discord
                        </span>
                    </div>
                </div>

                {/* Right Links */}
                <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
                    <Link to="/courses" className="transition hover:text-blue-400">
                        Courses
                    </Link>

                    <Link to="/problems" className="transition hover:text-blue-400">
                        Problems
                    </Link>

                    <Link to="/leaderboard" className="transition hover:text-blue-400">
                        Leaderboard
                    </Link>

                    <Link to="/login" className="transition hover:text-blue-400">
                        Join
                    </Link>
                </div>

            </div>
        </footer>
    );
}

export default Footer;