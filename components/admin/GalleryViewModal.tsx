"use client";

import Image from "next/image";

interface GalleryImage {
  id: number;
  title: string;
  image: string;
}

interface GalleryViewModalProps {
  image: GalleryImage | null;
  onClose: () => void;
}

export default function GalleryViewModal({
  image,
  onClose,
}: GalleryViewModalProps) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">
          {image.title}
        </h2>

        <div className="flex justify-center">
          <Image
            src={image.image}
            alt={image.title}
            width={700}
            height={500}
            className="rounded-lg object-cover max-h-[500px]"
          />
        </div>
      </div>
    </div>
  );
}