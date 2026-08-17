export default function Home() {
    return (
        <section className="rounded-2xl border border-neutral-200 bg-white p-10 shadow-sm">
            <h1 className="text-3xl font-semibold tracking-tight">
                Minimal React Router Example
            </h1>

            <p className="mt-4 leading-7 text-neutral-600">
                This is a simple React Router v7 example with mock data and Tailwind
                CSS styling.
            </p>

            <div className="mt-8">
                <a
                    href="/posts"
                    className="inline-block rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
                >
                    View Posts
                </a>
            </div>
        </section>
    );
}