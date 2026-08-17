import { Link } from "react-router";

export default function Navbar() {
    return (
        <nav className="mb-10 flex items-center justify-between border-b border-neutral-200 pb-6">
            <Link to="/" className="text-lg font-semibold tracking-tight">
                Minimal Blog
            </Link>

            <div className="flex items-center gap-6">
                <Link
                    to="/"
                    className="text-sm text-neutral-600 transition hover:text-neutral-900"
                >
                    Home
                </Link>

                <Link
                    to="/about"
                    className="text-sm text-neutral-600 transition hover:text-neutral-900"
                >
                    About
                </Link>

                <Link
                    to="/posts"
                    className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
                >
                    Posts
                </Link>
            </div>
        </nav>
    );
}