import Link from "next/link";
import { Post } from "@/types/post";
import DeleteButton from "@/components/DeleteButton";

async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Posts</h1>
        <Link
          href="/posts/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nuevo
        </Link>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white border rounded p-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold text-lg">{post.title}</h2>
                <p className="text-gray-500 text-sm mt-1">
                  {post.body.substring(0, 100)}...
                </p>
              </div>
              <div className="flex items-center gap-3 ml-4">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    post.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {post.status}
                </span>
                <Link
                  href={`/posts/${post.id}/edit`}
                  className="text-blue-600 text-sm"
                >
                  Editar
                </Link>
                <DeleteButton id={post.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
