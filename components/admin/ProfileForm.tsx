"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
interface AdminProfile {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  image: string;
}
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

export default function ProfileForm() {
  const pathname = usePathname();
  const router = useRouter();

  const [profile, setProfile] = useState<AdminProfile>({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    role: "",
    image: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    async function getProfile() {
      const response = await fetch("/data/admin.json", {
        cache: "no-store",
      });
      const data = await response.json();

      setProfile(data);
    }

    getProfile();
  }, [pathname]);

  const handleSave = async () => {
    try {
      let imagePath = profile.image;

      // Upload new image if selected
      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const uploadData = await uploadResponse.json();
        console.log("Upload Response:", uploadData);

        imagePath = uploadData.imagePath;
      }

      const updatedProfile = {
        ...profile,
        image: imagePath,
      };
      console.log("Updated Profile:", updatedProfile);

      const response = await fetch("/api/admin", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProfile),
      });

      const result = await response.json();
      console.log("PUT Response:", result);

      if (result.success) {
        setProfile(updatedProfile);
        setImageFile(null);

        toast.success("Profile updated successfully!");

        setTimeout(() => {
          router.push("/admin/dashboard");
          //     router.refresh();
        }, 1500);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };
  return (
    <>
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-8">
        <div className=" border-b border-gray-300 pb-4 mb-8">
          <h1 className="text-3xl font-bold  text-center  text-gray-800">
            My Profile
          </h1>
          <p className="text-gray-500 mt-1 text-center">
            View and update your personal information.
          </p>
        </div>

        {/* Profile Image */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src={imageFile ? URL.createObjectURL(imageFile) : profile.image}
            alt="Profile"
            width={128}
            height={128}
            className=" rounded-full object-cover border-4 border-gray-200"
          />
          <h3 className="mt-4 text-xl font-semibold">{profile.fullName}</h3>

          <p className="text-gray-500">{profile.role}</p>

          <label className="mt-4 cursor-pointer bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-700">
            Change Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 font-medium">Full Name</label>

            <input
              type="text"
              value={profile.fullName}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  fullName: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Username</label>

            <input
              type="text"
              value={profile.username}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  username: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>

            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  email: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Phone</label>

            <input
              type="text"
              value={profile.phone}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  phone: e.target.value,
                })
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Role</label>

            <input
              type="text"
              value={profile.role}
              disabled
              className="w-full rounded-lg border border-gray-300 px-4 py-3 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex justify-end mt-8">
          <button
            onClick={handleSave}
            className="bg-amber-500 hover:bg-amber-700 transition text-white px-6 py-3 rounded-lg  shadow-sm"
          >
            Save Changes
          </button>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}
