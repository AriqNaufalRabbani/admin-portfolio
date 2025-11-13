"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Props = { id?: string; initialData?: any };

export default function ProjectForm({ id, initialData }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initialData?.title || "",
    descr: initialData?.descr || "",
    tags: initialData?.tags || [],
    github_url: initialData?.github_url || "",
    demo_url: initialData?.demo_url || "",
    images: initialData?.images || [],
  });

  const [tagInput, setTagInput] = useState("");
  const [uploading, setUploading] = useState(false);

  // ✅ Tambah Tag
  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, t] }));
      setTagInput("");
    }
  };

  // ✅ Hapus Tag
  const removeTag = (t: string) =>
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((x: string) => x !== t),
    }));

  // ✅ Upload Gambar ke Supabase Storage
  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const fileName = `${Date.now()}-${file.name}`;
        const { error } = await supabase.storage
          .from("projects")
          .upload(fileName, file);
        if (error) throw error;

        const { data } = supabase.storage.from("projects").getPublicUrl(fileName);
        uploaded.push(data.publicUrl);
      }
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
    } catch (err) {
      console.error(err);
      alert("Upload failed. Check your Supabase Storage policy.");
    } finally {
      setUploading(false);
    }
  }

  // ✅ Hapus gambar dari form (tidak hapus dari storage)
  const removeImage = (url: string) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((img: string) => img !== url),
    }));
  };

  // ✅ Simpan ke Database
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form };
    if (id) {
      await supabase.from("projects").update(payload).eq("id", id);
    } else {
      await supabase.from("projects").insert(payload);
    }
    router.push("/projects");
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-w-2xl mx-auto p-6 bg-base-100 rounded-2xl shadow-lg border border-base-300"
    >
      <h2 className="text-2xl font-semibold text-center">
        {id ? "Edit Project" : "Create New Project"}
      </h2>

      <input
        className="input input-bordered w-full"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="textarea textarea-bordered w-full"
        placeholder="Description"
        value={form.descr}
        onChange={(e) => setForm({ ...form, descr: e.target.value })}
      />

      {/* TAGS */}
      <div>
        <label className="block text-sm font-semibold mb-1">Tags</label>
        <div className="flex gap-2 mb-2">
          <input
            className="input input-bordered flex-1"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add tag"
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={addTag}
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {form.tags.map((t: string) => (
            <div
              key={t}
              className="badge badge-primary badge-lg gap-2 cursor-pointer"
              onClick={() => removeTag(t)}
            >
              {t} ✕
            </div>
          ))}
        </div>
      </div>

      {/* GITHUB URL */}
      <input
        className="input input-bordered w-full"
        placeholder="GitHub URL"
        value={form.github_url}
        onChange={(e) => setForm({ ...form, github_url: e.target.value })}
      />

      {/* Demo URL */}
      <input
        className="input input-bordered w-full"
        placeholder="Demo URL"
        value={form.demo_url}
        onChange={(e) => setForm({ ...form, demo_url: e.target.value })}
      />

      {/* IMAGE UPLOAD */}
      <div>
        <label className="block text-sm font-semibold mb-1">Images</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          className="file-input file-input-bordered w-full"
        />
        {uploading && (
          <p className="text-sm text-gray-500 mt-1">Uploading...</p>
        )}
        <div className="grid grid-cols-3 gap-3 mt-3">
          {form.images.map((url: string) => (
            <div key={url} className="relative group">
              <img
                src={url}
                className="w-full h-32 object-cover rounded-lg border"
                alt="Project"
              />
              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute top-1 right-1 btn btn-xs btn-error opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SUBMIT BUTTON */}
      <button
        className={`btn btn-primary w-full ${uploading ? "btn-disabled" : ""}`}
        type="submit"
      >
        {id ? "Update Project" : "Create Project"}
      </button>
    </form>
  );
}
