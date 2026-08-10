"use client";
import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { Bell, Palette, Clock3, Globe } from "lucide-react";

interface Preferences {
  emailNotifications: boolean;
  reservationNotifications: boolean;
  soundNotifications: boolean;
  theme: string;
  autoLogout: string;
  language: string;
}

interface Admin {
  preferences: Preferences;
}

export default function AccountSettingsForm() {
  const router = useRouter();
  const [admin, setAdmin] = useState<Admin | null>(null);

  useEffect(() => {
    fetch("/api/admin")
      .then((res) => res.json())
      .then((data) => setAdmin(data));
  }, []);

  const handleSaveSettings = async () => {
    if (!admin) return;

    try {
      const response = await fetch("/api/admin", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(admin),
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Settings updated successfully!");

        setTimeout(() => {
          router.push("/admin/dashboard");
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
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
      {/* Header */}
      <div className=" pb-4 mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Change Setting</h1>

        <p className="text-gray-500 mt-1">Update your Setting.</p>
      </div>
      {/* Card */}

      <div className="space-y-6">
        {/* Notifications */}
        <div className="border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Bell className="text-amber-500" size={22} />

            <h2 className="text-lg font-semibold mb-4">Notifications</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span>Email Notifications</span>

              <input
                type="checkbox"
                checked={admin?.preferences.emailNotifications ?? false}
                onChange={(e) =>
                  setAdmin((prev) =>
                    prev
                      ? {
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            emailNotifications: e.target.checked,
                          },
                        }
                      : prev,
                  )
                }
                className="w-5 h-5 accent-amber-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span>Reservation Notifications</span>

              <input
                type="checkbox"
                checked={admin?.preferences.reservationNotifications ?? false}
                onChange={(e) =>
                  setAdmin((prev) =>
                    prev
                      ? {
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            reservationNotifications: e.target.checked,
                          },
                        }
                      : prev,
                  )
                }
                className="w-5 h-5 accent-amber-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span>Sound Notifications</span>

              <input
                type="checkbox"
                checked={admin?.preferences.soundNotifications ?? false}
                onChange={(e) =>
                  setAdmin((prev) =>
                    prev
                      ? {
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            soundNotifications: e.target.checked,
                          },
                        }
                      : prev,
                  )
                }
                className="w-5 h-5 accent-amber-500"
              />
            </label>
          </div>
        </div>

        {/* Theme  */}
        <div className="border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Palette className="text-amber-500" size={22} />
            <h2 className="text-lg font-semibold mb-4">Appearance</h2>
          </div>

          <div className="flex gap-8">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="theme"
                value="light"
                checked={admin?.preferences.theme === "light"}
                onChange={() =>
                  setAdmin((prev) =>
                    prev
                      ? {
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            theme: "light",
                          },
                        }
                      : prev,
                  )
                }
                className="accent-amber-500"
              />
              Light
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="theme"
                value="dark"
                checked={admin?.preferences.theme === "dark"}
                onChange={() =>
                  setAdmin((prev) =>
                    prev
                      ? {
                          ...prev,
                          preferences: {
                            ...prev.preferences,
                            theme: "dark",
                          },
                        }
                      : prev,
                  )
                }
                className="accent-amber-500"
              />
              Dark
            </label>
          </div>
        </div>

        {/* Auto Logout */}
        <div className="border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Clock3 className="text-amber-500" size={22} />

            <h2 className="text-lg font-semibold mb-4">Session</h2>
          </div>

          <label className="block mb-2">Auto Logout</label>

          <select
            value={admin?.preferences.autoLogout ?? "30"}
            onChange={(e) =>
              setAdmin((prev) =>
                prev
                  ? {
                      ...prev,
                      preferences: {
                        ...prev.preferences,
                        autoLogout: e.target.value,
                      },
                    }
                  : prev,
              )
            }
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-amber-500"
          >
            <option value="15">15 Minutes</option>
            <option value="30">30 Minutes</option>
            <option value="60">60 Minutes</option>
          </select>
        </div>
        {/* Language */}
        <div className="border rounded-xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <Globe className="text-amber-500" size={22} />
            <h2 className="text-lg font-semibold mb-4">Language</h2>
          </div>

          <select
            value={admin?.preferences.language ?? "English"}
            onChange={(e) =>
              setAdmin((prev) =>
                prev
                  ? {
                      ...prev,
                      preferences: {
                        ...prev.preferences,
                        language: e.target.value,
                      },
                    }
                  : prev,
              )
            }
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-amber-500"
          >
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>
        {/* Button */}
        <div className="flex justify-end mt-8">
          <button
            type="button"
            onClick={handleSaveSettings}
            className="bg-amber-500 hover:bg-amber-600 transition text-white font-medium px-6 py-3 rounded-lg shadow-sm"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
