"use client";

import Link from "next/link";
import {useState} from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  User,
  Phone,
  Users,
  CalendarDays,
  Clock3,
  MessageSquare,
} from "lucide-react";

export default function Page() {
     const router = useRouter();

const [formData, setFormData] = useState({
  name: "",
  phone: "",
  persons: "",
  date: "",
  time: "",
  message: "",
});

const [errors, setErrors] = useState({
  name: "",
  phone: "",
  persons: "",
  date: "",
  time: "",
});

const [loading, setLoading] = useState(false);

// const [availableTables, setAvailableTables] = useState<number | null>(null);

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));

  setErrors((prev) => ({
    ...prev,
    [name]: "",
  }));
};

const validate = () => {
  const newErrors = {
    name: "",
    phone: "",
    persons: "",
    date: "",
    time: "",
  };

  let valid = true;

  if (!formData.name.trim()) {
    newErrors.name = "Name is required";
    valid = false;
  }

  if (!formData.phone.trim()) {
    newErrors.phone = "Phone number is required";
    valid = false;
  } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
    newErrors.phone = "Enter a valid 10-digit phone number";
    valid = false;
  }

  if (!formData.persons) {
    newErrors.persons = "Number of guests is required";
    valid = false;
  } else if (Number(formData.persons) <= 0) {
    newErrors.persons = "Guests must be at least 1";
    valid = false;
  }

  if (!formData.date) {
    newErrors.date = "Reservation date is required";
    valid = false;
  }

  if (!formData.time) {
    newErrors.time = "Reservation time is required";
    valid = false;
  }

  setErrors(newErrors);

  return valid;
};

// const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();
//   alert("Form submitted");
// };

const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();


  if (!validate()) return;
  console.log("Submit clicked");

  try {
    setLoading(true);
    console.log("Sending:", formData);

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    console.log("Response:", response);
    console.log("Status:", response.status);
    console.log("OK:", response.ok);

    const text = await response.text();
console.log("Raw Response:", text);

const result = text ? JSON.parse(text) : {};

console.log("Result:", result);
//     const result = await response.json();


    if (result.success) {
      toast.success(result.message);

      setFormData({
        name: "",
        phone: "",
        persons: "",
        date: "",
        time: "",
        message: "",
      });
       setErrors({
    name: "",
    phone: "",
    persons: "",
    date: "",
    time: "",
    
  });
//    setAvailableTables(null);
  setLoading(false);
}
    else{
          toast.error(result.message);
          setLoading(false);
      }
     
  } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Something went wrong!");
    }
};

const handleCancel = () => {
  const hasData =
    formData.name ||
    formData.phone ||
    formData.persons ||
    formData.date ||
    formData.time ||
    formData.message;

  if (hasData) {
    const confirmLeave = window.confirm(
      "Are you sure you want to cancel? All unsaved changes will be lost."
    );

    if (!confirmLeave) return;
  }

  router.push("/admin/dashboard");
};
  return (
     
<>
    <section className="max-w-6xl mx-auto p-8">

      {/* Back Button */}
      <Link
        href="/admin/reservations"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-amber-600 font-medium mb-8"
      >
        <ArrowLeft size={18} />
        Back to Reservations
      </Link>

      {/* Heading */}
      <div className="mb-8 ">
        <h1 className="text-4xl font-bold text-slate-800 text-center">
          New Reservation
        </h1>

        <p className="text-slate-500 mt-2 text-center">
          Create a reservation for your customer.
        </p>
      </div>

      {/* Main Card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* LEFT COLUMN */}
          <div>

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Customer Information
            </h2>

            <div className="space-y-6">

              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <User size={18} />
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
  value={formData.name}
  onChange={handleChange}
                  placeholder="Enter customer name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 outline-none"
                />
                {errors.name && (
  <p className="text-red-500 text-sm mt-1">
    {errors.name}
  </p>
)}
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Phone size={18} />
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
  value={formData.phone}
  onChange={handleChange}
                  placeholder="phone no"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 outline-none"
                />{errors.phone && (
  <p className="text-red-500 text-sm mt-1">
    {errors.phone}
  </p>
)}
              </div>

              {/* Guests */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Users size={18} />
                  Number of Guests
                </label>

                <input
                  type="number"  name="persons"
  value={formData.persons}
  onChange={handleChange}
                  placeholder="2"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 outline-none"
                />
                {errors.persons && (
  <p className="text-red-500 text-sm mt-1">
    {errors.persons}
  </p>
)}
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div>

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Reservation Details
            </h2>

            <div className="space-y-6">

              {/* Date */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <CalendarDays size={18} />
                  Reservation Date
                </label>

                <input
                  type="date"
                  name="date"
  value={formData.date}
  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 outline-none"
                />
                {errors.date && (
  <p className="text-red-500 text-sm mt-1">
    {errors.date}
  </p>
)}
              </div>

              {/* Time */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Clock3 size={18} />
                  Reservation Time
                </label>

                <input
                  type="time"
                  name="time"
  value={formData.time}
  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-400 outline-none"
                />
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <MessageSquare size={18} />
                  Special Request
                </label>

                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
  onChange={handleChange}
                  placeholder="Special request (optional)"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 resize-none focus:ring-2 focus:ring-amber-400 outline-none"
                />
              </div>

            </div>

          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 mt-10">

         <button
  type="button"
  onClick={handleCancel}
  className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
>
  Cancel
</button>

          <button
  type="submit"
  disabled={loading}
  className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400 text-white font-semibold shadow-lg transition"
>
  {loading ? "Saving..." : "Save Reservation"}
</button>
        </div>

      </form>

    </section>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="light"
    />
    </>
  );
}