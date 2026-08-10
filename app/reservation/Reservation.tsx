"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface ReservationData {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export default function page() {
  // store the static information of reservation page
  const [reservation, setReservation] = useState<ReservationData | null>(null);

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
    message: "",
  });

  const [loading, setLoading] = useState(false);

//store the available tables for Date+Time 
  const [availableTables, setAvailableTables] = useState<number | null>(null);

  useEffect(() => {
    async function getReservation() {
      const response = await fetch("/data/reservation.json");

      const data = await response.json();

      setReservation(data);
    }

    getReservation();
  }, []);

  if (!reservation) {
    return null;
  }

  const today = new Date().toISOString().split("T")[0];

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 14);

  const maxBookingDate = maxDate.toISOString().split("T")[0];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "date" || name === "time") {
      const newDate = name === "date" ? value : formData.date;
      const newTime = name === "time" ? value : formData.time;

      checkAvailability(newDate, newTime);
    }

    // Remove/update error while typing
    setErrors((prev) => {
      const newErrors = { ...prev };

      switch (name) {
        case "name":
          if (value.trim() === "") {
            newErrors.name = "Name is required";
          } else if (!/^[A-Za-z ]+$/.test(value)) {
            newErrors.name = "Only letters are allowed";
          } else {
            newErrors.name = "";
          }
          break;

        case "phone":
          if (value.trim() === "") {
            newErrors.phone = "Phone is required";
          } else if (!/^[6-9]\d{9}$/.test(value)) {
            newErrors.phone = "Enter a valid 10-digit mobile number.";
          } else {
            newErrors.phone = "";
          }
          break;

        case "persons":
          if (Number(value) < 1 || Number(value) > 20) {
            newErrors.persons = "Persons should be between 1 and 20.";
          } else {
            newErrors.persons = "";
          }
          break;

        case "date":
          newErrors.date = value ? "" : "Select a date.";
          break;

        case "time":
          newErrors.time = value ? "" : "Select a time.";
          break;

        case "message":
          if (value.trim() !== "" && value.trim().length < 10) {
            newErrors.message = "Message must contain at least 10 characters.";
          } else {
            newErrors.message = "";
          }
          break;
      }

      return newErrors;
    });
  };

  const validate = () => {
    let newErrors = {
      name: "",
      phone: "",
      persons: "",
      date: "",
      time: "",
      message: "",
    };

    let isValid = true;

    // Name
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(formData.name)) {
      newErrors.name = "Only letters are allowed";
      isValid = false;
    }

    // Phone

    if (formData.phone.trim() === "") {
      newErrors.phone = "phone is required";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
      isValid = false;
    }

    // Persons
    if (Number(formData.persons) < 1 || Number(formData.persons) > 20) {
      newErrors.persons = "Persons should be between 1 and 20.";
      isValid = false;
    }

    // Date
    if (!formData.date) {
      newErrors.date = "Select a date.";
      isValid = false;
    }

    // Time
    if (!formData.time) {
      newErrors.time = "Select a time.";
      isValid = false;
    }
    const openingTime = "10:00";
    const closingTime = "23:00";

    if (
      formData.time &&
      (formData.time < openingTime || formData.time > closingTime)
    ) {
      newErrors.time =
        "Booking is available only between 10:00 AM and 11:00 PM.";
      isValid = false;
    }

    const now = new Date();

    const today = now.toISOString().split("T")[0];

    const currentTime = now.toTimeString().slice(0, 5);

    if (
      formData.date === today &&
      formData.time &&
      formData.time <= currentTime
    ) {
      newErrors.time = "Please choose a future time.";
      isValid = false;
    }

    // Message (Optional)
    if (formData.message.trim() !== "" && formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    //   setTimeout(() => {
    //     toast.success("🎉\ Table Booked Successfully!");

    //     setLoading(false);
    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message);
        setLoading(false);
        return;
      }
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
        message: "",
      });
      setAvailableTables(null);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      toast.error("Something went wrong!");
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setErrors((prev) => {
      const newErrors = { ...prev };

      switch (name) {
        case "name":
          if (value.trim() === "") {
            newErrors.name = "Name is required";
          } else if (!/^[A-Za-z ]+$/.test(value)) {
            newErrors.name = "Only letters are allowed";
          } else {
            newErrors.name = "";
          }
          break;

        case "phone":
          if (value.trim() === "") {
            newErrors.phone = "Phone is required";
          } else if (!/^[6-9]\d{9}$/.test(value)) {
            newErrors.phone = "Enter a valid 10-digit mobile number.";
          } else {
            newErrors.phone = "";
          }
          break;

        case "persons":
          if (Number(value) < 1 || Number(value) > 20) {
            newErrors.persons = "Persons should be between 1 and 20.";
          } else {
            newErrors.persons = "";
          }
          break;

        case "date":
          newErrors.date = value ? "" : "Select a date.";
          break;

        case "time":
          newErrors.time = value ? "" : "Select a time.";
          break;

        case "message":
          if (value.trim() !== "" && value.trim().length < 10) {
            newErrors.message = "Message must contain at least 10 characters.";
          } else {
            newErrors.message = "";
          }
          break;
      }

      return newErrors;
    });
  };

  const checkAvailability = async (date: string, time: string) => {
    if (!date || !time) return;

    const response = await fetch(`/api/availability?date=${date}&time=${time}`);

    const data = await response.json();

    setAvailableTables(data.availableTables);
  };

  return (
    <section className="bg-[#111] overflow-hidden py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-14 lg:mb-16">
          <div className="flex justify-center items-center max-w-sm mx-auto">
            <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
              {reservation.subtitle}
            </p>

            <div className="w-12 h-[1px] bg-yellow-500"></div>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
            {reservation.title}
          </h2>
        </div>

        {/* content */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 md:gap-14 lg:gap-20 xl:gap-24 items-center ">
          <div className="relative overflow-hidden rounded-2xl w-full  group">
            <Image
              src="/bistro1.png"
              alt="Reservation Table"
              width={300}
              height={400}
              className="w-full h-72 sm:h-96 md:h-[450px] lg:h-[500px] xl:h-[600px] object-cover transition duration-700 group-hover:scale-110"
            />
          </div>

          {/* Content */}
          <div className="w-full text-center lg:text-left ">
            <p className="mt-4 lg:mt-6 text-sm sm:text-base md:text-lg leading-7 sm:leading-8  xl:text-lg text-yellow-400">
              {reservation.description}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 sm:mt-8 space-y-5 sm:space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <input
                    id="name"
                    aria-label="Your Name"
                    className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base xl:text-lg text-white outline-none focus:border-yellow-500"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your Name"
                  />

                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.name}
                  </p>
                </div>

                <div>
                  <input
                    id="phone"
                    aria-label="Phone Number"
                    className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base xl:text-lg text-white outline-none focus:border-yellow-500"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Phone"
                  />
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.phone}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <input
                    id="persons"
                    aria-label="Number of Persons"
                    className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base xl:text-lg text-white outline-none focus:border-yellow-500"
                    type="number"
                    name="persons"
                    value={formData.persons}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Persons"
                  />
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.persons}
                  </p>
                </div>

                <div>
                  <input
                    id="date"
                    aria-label="Reservation Date"
                    className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base xl:text-lg text-white outline-none focus:border-yellow-500"
                    style={{ colorScheme: "dark" }}
                    type="date"
                    name="date"
                    min={today}
                    max={maxBookingDate}
                    value={formData.date}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  />

                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.date}
                  </p>
                </div>

                <div>
                  <input
                    id="time"
                    aria-label="Reservation Date"
                    className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base xl:text-lg text-white outline-none focus:border-yellow-500"
                    style={{ colorScheme: "dark" }}
                    type="time"
                    name="time"
                    onBlur={handleBlur}
                    value={formData.time}
                    onChange={handleChange}
                  />

                  {availableTables !== null && (
                    <p
                      className={`mt-2 text-sm sm:text-base font-semibold${
                        availableTables > 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {availableTables > 0
                        ? ` Tables Available: ${availableTables}`
                        : " No Tables Available"}
                    </p>
                  )}
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.time}
                  </p>
                </div>
              </div>

              <div>
                <textarea
                  id="message"
                  aria-label="Additional Message"
                  className="w-full bg-transparent border border-gray-700 px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white outline-none focus:border-yellow-500 resize-none"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Message(Optional)"
                />
                <p className="mt-1 text-xs sm:text-sm text-red-500">
                  {errors.message}
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || availableTables === 0}
                className={`w-full sm:w-auto px-8 sm:px-10 xl:px-12 py-3 sm:py-4 text-sm uppercase tracking-[2px] sm:tracking-[4px] transition
                 ${
                   loading || availableTables === 0
                     ? "bg-gray-500 cursor-not-allowed text-white"
                     : "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black"
                 }`}
              >
                {loading ? "Booking..." : "Book Now"}
              </button>
            </form>
          </div>
        </div>
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      </div>
    </section>
  );
}
