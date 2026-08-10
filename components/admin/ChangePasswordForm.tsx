"use client";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";

interface Admin {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  image: string;
  password: string;
}

export default function ChangePasswordForm() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [admin, setAdmin] = useState<Admin | null>(null);

  useEffect(() => {
    fetch("/api/admin")
      .then((res) => res.json())
      .then((data) => setAdmin(data));
  }, []);

  const handleUpdatePassword = async () => {
    if (!admin) return;

    // Check current password
    if (currentPassword !== admin.password) {
      toast.error("Current password is incorrect.");
      return;
    }

    // Check password length
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    // Check confirm password
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match.");
      return;
    }

    try {
      const updatedAdmin = {
        ...admin,
        password: newPassword,
      };

      const response = await fetch("/api/admin", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedAdmin),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Password updated successfully!");

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

        setTimeout(() => {
          router.push("/admin/dashboard");
        }, 1500);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };
  return (
    <>
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
        {/* Header */}
        <div className="border-b border-gray-200 pb-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Change Password</h1>

          <p className="text-gray-500 mt-1">Update your account password.</p>
        </div>
        {/* Card */}

        <div className="space-y-6">
          {/* Current Password */}
          <div>
            <label className="block mb-2 font-medium">Current Password</label>

            <div className="relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block mb-2 font-medium">New Password</label>

            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 font-medium">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleUpdatePassword}
              className="bg-amber-500 hover:bg-amber-600 transition text-white font-medium px-6 py-3 rounded-lg shadow-sm"
            >
              Update Password
            </button>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} theme="light" />
    </>
  );
}
