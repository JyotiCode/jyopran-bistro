import Image from "next/image";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

interface GalleryImage {
  id: number;
  title: string;
  image: string;
}

interface GalleryEditModalProps {
  image: GalleryImage | null;
  onClose: () => void;
  onUpdate: () => void;
}

export default function GalleryEditModal({
  image,
  onClose,
  onUpdate,
}: GalleryEditModalProps) {
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  useEffect(() => {
    if (image) {
      setTitle(image.title);
      setImageFile(null);
    }
  }, [image]);

  if (!image) return;

  const handleUpdate = async () => {
    console.log("Update button clicked");

    let imagePath = image.image;

    // Upload a new image only if one was selected
    if (imageFile) {
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        toast.error("Image upload failed");
        return;
      }

      imagePath = uploadData.imagePath;
    }

    const res = await fetch("/api/gallery", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: image.id,
        title,
        image: imagePath,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message);
      return;
    }

    toast.success("Gallery updated successfully");

    onUpdate();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold mb-6">Edit Gallery Image</h2>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium">Current Image</label>

          <Image
            src={image.image}
            alt={image.title}
            width={150}
            height={100}
            className="rounded-lg object-cover"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">
            Change Image (Optional)
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />
        </div>

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="border px-4 py-2 rounded-lg">
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
