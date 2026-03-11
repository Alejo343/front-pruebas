"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Post } from "@/types/post";

export default function EditPost() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({ title: "", body: "", status: "active" });

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`)
      .then((res) => res.json())
      .then((post: Post) =>
        setForm({
          title: post.title,
          body: post.body,
          status: post.status,
        }),
      );
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    router.push("/");
    router.refresh();
  };

  return (
    <main className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Editar Post</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded p-6 shadow-sm space-y-4"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Título</label>
          <input
            type="text"
            className="w-full border rounded p-2"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Cuerpo</label>
          <textarea
            rows={5}
            className="w-full border rounded p-2"
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            className="w-full border rounded p-2"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Actualizar
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="text-gray-500"
          >
            Cancelar
          </button>
        </div>
      </form>
    </main>
  );
}
