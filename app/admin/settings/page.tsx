"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { BookOpen, MonitorPlay, Store, ShieldCheck } from "lucide-react";

interface Settings {
  adminUsername: string;
  adminPassword: string;
  restaurantName: string;
  tagline: string;
  heroDescription: string;
  footerdescription: string;
  phone: string;
  email: string;
  address: string;
  openingTime: string;
  closingTime: string;
  facebook: string;
  instagram: string;
  twitter: string;
  aboutTitle: string;
  aboutDescription: string;
  establishedYear: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    adminUsername: "",
    adminPassword: "",
    restaurantName: "",
    tagline: "",
    heroDescription: "",
    footerdescription: "",
    phone: "",
    email: "",
    address: "",
    openingTime: "",
    closingTime: "",
    facebook: "",
    instagram: "",
    twitter: "",
    aboutTitle: "",
    aboutDescription: "",
    establishedYear: "",
  });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    await fetch("/api/settings", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(settings),
    });

    alert("Settings Updated Successfully");
  };

  return (
    <div className="p-6">
      <div className="bg-gray-100 rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Restaurant Settings
        </h1>
        <div className="bg-gray-50 rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold">Admin Credentials</h2>
          </div>

          <div className="space-y-5">
            <input
              type="text"
              name="adminUsername"
              placeholder="Admin Username"
              value={settings.adminUsername}
              onChange={handleChange}
              className="border rounded-lg p-3 m-2"
            />
            <input
              type="password"
              name="adminPassword"
              placeholder="Admin Password"
              value={settings.adminPassword}
              onChange={handleChange}
              className="border rounded-lg p-3 m-2"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Store className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold">Restaurant Information</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              name="restaurantName"
              placeholder="Restaurant Name"
              value={settings.restaurantName}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="phone"
              placeholder="Phone"
              value={settings.phone}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="email"
              placeholder="Email"
              value={settings.email}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="address"
              placeholder="Address"
              value={settings.address}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="openingTime"
              placeholder="Opening Time"
              value={settings.openingTime}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              name="closingTime"
              placeholder="Closing Time"
              value={settings.closingTime}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <MonitorPlay className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold">Hero Section</h2>
          </div>

          <div className="space-y-5">
            <input
              name="tagline"
              placeholder="Hero Tagline"
              value={settings.tagline}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <textarea
              name="heroDescription"
              placeholder="Hero Description"
              value={settings.heroDescription}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 h-28"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl border p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold">About Section</h2>
          </div>

          <div className="space-y-5">
            <input
              name="aboutTitle"
              placeholder="About Title"
              value={settings.aboutTitle}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <input
              name="establishedYear"
              placeholder="Established Year"
              value={settings.establishedYear}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <textarea
              name="aboutDescription"
              placeholder="About Description"
              value={settings.aboutDescription}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 h-28"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-3 rounded-lg transition"
        >
          <Save size={18} />
          Save Settings
        </button>
      </div>
    </div>
  );
}
