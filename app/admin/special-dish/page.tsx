"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChefHat, Upload, Save } from "lucide-react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface SpecialDish {
  sectionTitle: string;
  priceLabel: string;
  title: string;
  subtitle: string;
  description: string;
  price: number | "";
  rating: number | "";
  image: string;
}

export default function page() {
  const [dish, setDish] = useState<SpecialDish>({
    sectionTitle: "",
    priceLabel: "",
    title: "",
    subtitle: "",
    description: "",
    price: "",
    rating: "",
    image: "",
  });
  const [errors, setErrors] = useState({
    title: "",
    subtitle: "",
    description: "",
    price: "",
    rating: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    async function fetchDish() {
      try {
        const response = await fetch("/api/special-dish");
        const data = await response.json();

        setDish(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load special dish");
      } finally {
        setLoading(false);
      }
    }

    fetchDish();
  }, []);
  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasChanges) return;

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasChanges]);

  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setDish({
      ...dish,
      [name]:
        name === "price" || name === "rating"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    });
    setHasChanges(true);
    setErrors((prev) => {
      const newErrors = { ...prev };

      switch (name) {
        case "title":
          newErrors.title = value.trim() === "" ? "Title is required" : "";
          break;

        case "subtitle":
          newErrors.subtitle =
            value.trim() === "" ? "Subtitle is required" : "";
          break;

        case "description":
          newErrors.description =
            value.trim().length < 20
              ? "Description must be at least 20 characters."
              : "";
          break;

        case "price":
          newErrors.price =
            Number(value) <= 0 ? "Price must be greater than 0." : "";
          break;

        case "rating":
          newErrors.rating =
            Number(value) < 1 || Number(value) > 5
              ? "Rating must be between 1 and 5."
              : "";
          break;
      }

      return newErrors;
    });
  };

  const uploadImage = async () => {
    if (!imageFile) return dish.image;

    const formData = new FormData();

    formData.append("image", imageFile);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    return data.imagePath;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const imagePath = await uploadImage();

      const updatedDish = {
        ...dish,
        image: imagePath,
      };

      const response = await fetch("/api/special-dish", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedDish),
      });

      const result = await response.json();

      if (result.success) {
        setDish(updatedDish);
        setHasChanges(false);

        setLastUpdated(new Date().toLocaleString("en-IN"));

        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setSaving(false);
    }
  };

  const validate = () => {
    const newErrors = {
      title: "",
      subtitle: "",
      description: "",
      price: "",
      rating: "",
    };

    let isValid = true;

    // Title
    if (dish.title.trim() === "") {
      newErrors.title = "Title is required";
      isValid = false;
    }

    // Subtitle
    if (dish.subtitle.trim() === "") {
      newErrors.subtitle = "Subtitle is required";
      isValid = false;
    }

    // Description
    if (dish.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters.";
      isValid = false;
    }

    // Price
    if (!dish.price || Number(dish.price) <= 0) {
      newErrors.price = "Price must be greater than 0.";
      isValid = false;
    }

    // Rating
    if (!dish.rating || Number(dish.rating) < 1 || Number(dish.rating) > 5) {
      newErrors.rating = "Rating must be between 1 and 5.";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  return (
    <div className="p-6">
      {loading ? (
        <div className="bg-white rounded-2xl shadow-md p-8 animate-pulse">
          <div className="h-8 w-64 bg-gray-200 rounded mb-10"></div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-5">
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>

            <div>
              <div className="h-72 bg-gray-200 rounded"></div>

              <div className="space-y-4 mt-6">
                <div className="h-8 bg-gray-200 rounded w-2/3"></div>

                <div className="h-5 bg-gray-200 rounded"></div>

                <div className="h-5 bg-gray-200 rounded"></div>

                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-md p-8">
          {/* Heading */}

          <div className="flex items-center gap-3 mb-8">
            <ChefHat className="text-amber-500" size={30} />
            <h1 className="text-3xl font-bold">Special Dish</h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left */}

            <div className="space-y-5">
              <input
                name="sectionTitle"
                placeholder="Section Title"
                value={dish.sectionTitle}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />

              <input
                name="priceLabel"
                placeholder="Price Label"
                value={dish.priceLabel}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />

              <input
                name="title"
                placeholder="Dish Title"
                value={dish.title}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>

              <input
                name="subtitle"
                placeholder="Subtitle"
                value={dish.subtitle}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />

              <p className="text-red-500 text-sm mt-1">{errors.subtitle}</p>

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={dish.price}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
              <p className="text-red-500 text-sm mt-1">{errors.price}</p>

              <input
                type="number"
                name="rating"
                placeholder="Rating"
                min={1}
                max={5}
                value={dish.rating}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
              <p className="text-red-500 text-sm mt-1">{errors.rating}</p>

              <textarea
                rows={5}
                name="description"
                placeholder="Description"
                value={dish.description}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              />
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>

              <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                <Upload className="text-amber-500" />

                <span>Upload Dish Image</span>

                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    setImageFile(e.target.files?.[0] || null);
                    setHasChanges(true);
                  }}
                />
              </label>

              <button
                onClick={handleSave}
                disabled={saving || !hasChanges}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg text-white transition
    ${
      saving || !hasChanges
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-amber-500 hover:bg-amber-600"
    }`}
              >
                <Save size={18} />
                {saving ? "Saving..." : hasChanges ? "Save Dish" : "No Changes"}
                {lastUpdated && (
                  <p className="text-sm text-gray-500 mt-3">
                    Last updated: {lastUpdated}
                  </p>
                )}
              </button>
            </div>

            {/* right-Live preview */}
            <div>
              <h2 className="font-semibold text-lg mb-4">Live Preview</h2>

              <div className="border rounded-2xl overflow-hidden">
                <div className="h-72 bg-gray-100 flex items-center justify-center">
                  {imageFile ? (
                    <Image
                      src={URL.createObjectURL(imageFile)}
                      alt="Preview"
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  ) : dish.image ? (
                    <Image
                      src={dish.image}
                      alt={dish.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <p className="text-gray-400">No Image Selected</p>
                  )}
                </div>

                <div className="p-6">
                  <p className="uppercase text-sm text-amber-500">
                    {dish.subtitle || "Subtitle"}
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {dish.title || "Dish Title"}
                  </h2>

                  <p className="text-gray-600 mt-4">
                    {dish.description || "Dish description..."}
                  </p>

                  <h3 className="text-amber-500 text-3xl font-bold mt-6">
                    price:
                    {dish.price ? `₹ ${dish.price}` : "Price"}
                  </h3>

                  <p className="mt-2">
                    rating:
                    {dish.rating ? `${dish.rating}/5` : "Rating"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
