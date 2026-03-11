"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("¿Eliminar este post?")) return;

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
      method: "DELETE",
    });

    router.refresh();
  };

  return (
    <button onClick={handleDelete} className="text-red-600 text-sm">
      Eliminar
    </button>
  );
}
