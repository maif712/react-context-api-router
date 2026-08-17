import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Posts() {
    return (
        <section>
            <div className="mb-6">
                <h1 className="text-3xl font-semibold tracking-tight">Posts</h1>
                <p className="mt-2 text-sm text-neutral-500">
                    Click a post to open its dynamic page.
                </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <ul className="divide-y divide-neutral-200">
                    {posts.map((post) => (
                        <li key={post.id}>
                            <Link
                                to={`/posts/${post.id}`}
                                className="block px-6 py-5 transition hover:bg-neutral-50"
                            >
                                <p className="text-xs uppercase tracking-wide text-neutral-400">
                                    Post #{post.id}
                                </p>

                                <h2 className="mt-1 font-medium text-neutral-900">
                                    {post.title}
                                </h2>

                                <p className="mt-1 truncate text-sm text-neutral-600">
                                    {post.body}
                                </p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}