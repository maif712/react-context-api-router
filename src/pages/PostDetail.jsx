import { useParams, Link } from "react-router";
import { posts } from "../data/posts";

export default function PostDetail() {
    const { postId } = useParams();

    const post = posts.find((item) => item.id === Number(postId));

    if (!post) {
        return (
            <section className="rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-sm">
                <h1 className="text-2xl font-semibold">Post not found</h1>

                <p className="mt-3 text-neutral-600">
                    The post you are looking for does not exist.
                </p>

                <Link
                    to="/posts"
                    className="mt-8 inline-block rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
                >
                    Back to Posts
                </Link>
            </section>
        );
    }

    return (
        <article className="rounded-2xl border border-neutral-200 bg-white p-10 shadow-sm">
            <Link
                to="/posts"
                className="text-sm text-neutral-500 transition hover:text-neutral-900"
            >
                ← Back to posts
            </Link>

            <p className="mt-8 text-xs uppercase tracking-wide text-neutral-400">
                Post #{post.id}
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                {post.title}
            </h1>

            <p className="mt-6 leading-7 text-neutral-700">{post.body}</p>
        </article>
    );
}