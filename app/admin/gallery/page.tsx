"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GalleryModal from "@/components/admin/GalleryModal";
import GalleryViewModal from "@/components/admin/GalleryViewModal";
import GalleryEditModal from "@/components/admin/GalleryEditModal";
GalleryEditModal;

interface GalleryImage {
  id: number;
  title: string;
  image: string;
}

export default function GalleryPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  //eye(view)
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  //pencil(edit)
  const [editItem, setEditItem] = useState<GalleryImage | null>(null);

  const fetchGallery = async () => {
    const response = await fetch("/api/gallery");
    const data = await response.json();

    setGallery(data);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error("Please enter image title");
      return;
    }

    if (!imageFile) {
      toast.error("Please select an image");
      return;
    }

    //    Upload Image
    const formData = new FormData();
    formData.append("image", imageFile);

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!uploadRes.ok) {
      toast.error("Image upload failed");
      return;
    }

    const uploadData = await uploadRes.json();
    console.log(uploadData);

    const galleryData = {
      title,
      image: uploadData.imagePath,
    };

    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(galleryData),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Failed to save gallery image");
      return;
    }

    toast.success("Gallery image added successfully!");

    setTitle("");
    setImageFile(null);
    setOpen(false);

    fetchGallery();
  };

  const filteredGallery = gallery.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this image?",
    );

    if (!confirmDelete) return;

    const res = await fetch(`/api/gallery?id=${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message);
      return;
    }

    toast.success("Image deleted successfully");
    fetchGallery();
  };

  return (
    <>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Gallery Management
            </h1>
            <p className="text-gray-500">Manage restaurant gallery images.</p>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition"
          >
            <Plus size={18} />
            Add Image
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700"
            size={18}
          />

          <input
            type="text"
            placeholder="Search image..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>

        {/* Table */}

        <div className="bg-white overflow-hidden rounded-xl shadow">
          <div className="overflow-x-auto">
            <table className="w-full ">
              <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
                <tr className="border-t hover:bg-amber-50/50 transition">
                  <th className="px-6 py-4 text-left">Image</th>
                  <th className="px-6 py-4 text-left">Title</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredGallery.length > 0 ? (
                  filteredGallery.map((item) => (
                    <tr key={item.id} className="border-t">
                      <td className="p-3">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={64}
                          height={64}
                          className=" w-15 h-15 rounded-full object-cover flex-shrink-0 border-2 border-yellow-500 group-hover:scale-110 transition duration-500"
                        />
                      </td>

                      <td className="font-semibold">{item.title}</td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => setSelectedImage(item)}
                            className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                          >
                            <Eye size={20} />
                          </button>

                          <button
                            onClick={() => setEditItem(item)}
                            className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200"
                          >
                            <Pencil size={20} />
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-6 text-gray-500">
                      No gallery images found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Modal */}
      <GalleryModal
        open={open}
        title={title}
        setTitle={setTitle}
        setOpen={setOpen}
        imageFile={imageFile}
        setImageFile={setImageFile}
        onSave={handleSave}
      />
      <ToastContainer position="top-right" />

      <GalleryViewModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      <GalleryEditModal
        image={editItem}
        onClose={() => setEditItem(null)}
        onUpdate={() => {
          fetchGallery();
          setEditItem(null);
        }}
      />
    </>
  );
}
