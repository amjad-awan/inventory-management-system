"use client";
import { useState, useEffect } from "react";
import { Edit2, Trash2, Plus, X, Image as ImageIcon } from "lucide-react";
import { CLIENT } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    const res = await CLIENT.get("/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0] || null;
    setPhoto(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      if (photo) formData.append("photo", photo);

      if (editingId) {
        await CLIENT.post(`/categories/${editingId}?_method=PUT`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await CLIENT.post("/categories", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setForm({ name: "", description: "" });
      setPhoto(null);
      setPreview(null);
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cat: any) => {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || "" });
    if (cat.photo_preview) setPreview(cat.photo_preview);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    await CLIENT.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div className="min-h-screen overflow-auto flex-1 bg-gray-50 text-black p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          🗂️ Category Management
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm border mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "✏️ Edit Category" : "➕ Add New Category"}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-1 font-medium">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border rounded-lg p-2 w-full focus:ring focus:ring-green-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1 font-medium">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="border rounded-lg p-2 w-full focus:ring focus:ring-green-200"
                rows={3}
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm mb-1 font-medium flex items-center gap-1">
                <ImageIcon size={16} /> Category Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="border rounded-lg p-2 w-full focus:ring focus:ring-green-200"
              />

              {preview && (
                <div className="mt-3">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-40 h-40 object-cover rounded-lg border shadow-sm"
                  />
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ name: "", description: "" });
                    setPreview(null);
                    setPhoto(null);
                  }}
                  className="flex items-center gap-2 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition"
                >
                  <X size={16} /> Cancel
                </button>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2"
              >
                {loading ? "Saving..." : editingId ? "Update" : "Add"}
                {!loading && <Plus size={16} />}
              </Button>
            </div>
          </div>
        </form>

        {/* LIST */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="p-3 font-semibold">Photo</th>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Description</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories?.map((cat) => (
                <tr key={cat._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    {cat.photo_preview ? (
                      <img
                        src={cat.photo_preview}
                        alt={cat.name}
                        className="w-12 h-12 object-cover rounded border"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 flex items-center justify-center rounded">
                        <ImageIcon className="text-gray-400" size={18} />
                      </div>
                    )}
                  </td>
                  <td className="p-3 font-medium">{cat.name}</td>
                  <td className="p-3 text-gray-700">
                    {cat.description || "—"}
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="inline-flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition"
                    >
                      <Edit2 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="inline-flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </td>
                </tr>
              ))}

              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center text-gray-500 py-6 italic"
                  >
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
