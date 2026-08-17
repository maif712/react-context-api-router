import { Link } from "react-router";

export default function NotFound() {
    return (
        <section className="rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-sm">
            <h1 className="text-5xl font-semibold">404</h1>

            <p className="mt-4 text-neutral-600">
                Sorry, this page does not exist.
            </p>

            <Link
                to="/"
                className="mt-8 inline-block rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
                Go Home
            </Link>
        </section>
    );
}