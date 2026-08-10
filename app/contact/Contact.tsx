"use client";
import { useState, useEffect } from "react";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ThumbsUp,
  CircleAlert,
  CircleCheckBig,
} from "lucide-react";

interface Settings {
  phone: string;
  email: string;
  address: string;
  openingTime: string;
  closingTime: string;
  instagram: string;
}

export default function Contact() {
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [settings, setSettings] = useState<Settings>({
    phone: "",
    email: "",
    address: "",
    openingTime: "",
    closingTime: "",
    instagram: "",
  });

  useEffect(() => {
    fetch("/data/settings.json")
      .then((res) => res.json())
      .then((data) => setSettings(data));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      message: "",
    };

    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) return;

    setSuccessMessage(
      "Thank you for contacting us. We'll get back to you shortly.",
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setTimeout(() => {
      setSuccessMessage("");
    }, 4000);
  };
  return (
    <section className="bg-[#111] overflow-hidden py-14 sm:py-16 lg:py-20  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center max-w-sm mx-auto">
            <div className="w-8 sm:w-10 lg:w-12 h-px bg-yellow-500"></div>

            <p className="mx-3 sm:mx-4 text-xs sm:text-sm uppercase tracking-[2px] sm:tracking-[4px] text-yellow-500">
              Contact Us
            </p>

            <div className="w-12 h-[1px] bg-yellow-500"></div>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-serif text-white">
            We would love to hear from you
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 md:gap-14 lg:gap-20 xl:gap-24 items-start">
          {/* Contact Details */}

          <div className=" w-full space-y-4 sm:space-y-5 ">
            <div className="group bg-[#1c1c1c] border border-gray-800 rounded-xl p-4 sm:p-5 flex items-center gap-5 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1  ">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-500">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-colors duration-300 group-hover:text-black" />
              </div>

              <div>
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Phone
                </h3>

                <a
                  href="tel:{settings.phone}"
                  className="text-sm sm:text-base text-gray-400 break-words"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="group bg-[#1c1c1c] border border-gray-800 rounded-xl p-4 sm:p-5 flex items-center gap-5 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-500">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-colors duration-300 group-hover:text-black" />
              </div>

              <div>
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Email
                </h3>

                <a
                  href="mailto:{settings.email}"
                  className="text-sm sm:text-base text-gray-400 break-words"
                >
                  {" "}
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="group bg-[#1c1c1c] border border-gray-800 rounded-xl p-4 sm:p-5 flex items-center gap-5 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-500">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-colors duration-300 group-hover:text-black" />
              </div>

              <div>
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Address
                </h3>

                <a
                  href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17472.88728996654!2d85.11746224691896!3d25.617263962982697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed584500e52619%3A0x4e33d67f5b7e4e22!2sCity%20Centre%20Mall!5e0!3m2!1sen!2sin!4v1785760011073!5m2!1sen!2sin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm sm:text-base text-gray-400 break-words"
                >
                  {" "}
                  {settings.address}
                </a>
              </div>
            </div>

            <div className="group bg-[#1c1c1c] border border-gray-800 rounded-xl p-4 sm:p-5 flex items-center gap-5 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-500">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-colors duration-300 group-hover:text-black" />
              </div>

              <div>
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Opening Hours
                </h3>

                <p className="text-sm sm:text-base text-gray-400 break-words">
                  Daily: {settings.openingTime} - {settings.closingTime}
                </p>
              </div>
            </div>

            <div className="group bg-[#1c1c1c] border border-gray-800 rounded-xl p-4 sm:p-5 flex items-center gap-5 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1 ">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500/10 flex items-center justify-center transition-all duration-300 group-hover:bg-yellow-500">
                <ThumbsUp className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 transition-colors duration-300 group-hover:text-black" />
              </div>

              <div>
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Instagram
                </h3>

                <a
                  href="/"
                  className="text-sm sm:text-base text-gray-400 break-words"
                >
                  {" "}
                  {settings.instagram}
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}

          <div className="w-full bg-[#1c1c1c] border border-gray-800 rounded-2xl p-5 sm:p-6 lg:p-8 xl:p-10 transition-all duration-300 hover:border-yellow-500 hover:-translate-y-1">
            <h3 className="text-2xl sm:text-3xl font-serif text-yellow-400 text-center">
              Send us a message
            </h3>
            <p className="mx-auto mb-8 max-w-md text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-center text-gray-400">
              Have questions about reservations, private dining, or our menu?
              Our team is always ready to assist you.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                aria-label="your Name"
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className={`w-full bg-transparent rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base mb-1 text-white outline-none transition-all duration-300 ${
                  errors.name
                    ? "border border-red-500"
                    : "border border-gray-700 focus:border-yellow-500"
                }`}
              />
              {errors.name && (
                <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-red-500">
                  <CircleAlert size={16} />
                  <span>{errors.name}</span>
                </div>
              )}

              <input
                aria-label="Email Address"
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className={`w-full bg-transparent rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white mb-1 outline-none transition-all duration-300 ${
                  errors.email
                    ? "border border-red-500"
                    : "border border-gray-700 focus:border-yellow-500"
                }`}
              />
              {errors.email && (
                <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-red-500">
                  <CircleAlert size={16} />
                  <span>{errors.email}</span>
                </div>
              )}

              <input
                aria-label="Phone Number"
                id="phone"
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Your Contact"
                className={`w-full bg-transparent rounded-lg px-4 sm:px-5 py-3 mb-1 sm:py-4 text-sm sm:text-base text-white outline-none transition-all duration-300 ${
                  errors.phone
                    ? "border border-red-500"
                    : "border border-gray-700 focus:border-yellow-500"
                }`}
              />
              {errors.phone && (
                <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-red-500">
                  <CircleAlert size={16} />
                  <span>{errors.phone}</span>
                </div>
              )}

              <textarea
                aria-label="Your Message"
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Your Message"
                className={`w-full bg-transparent rounded-lg px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base text-white outline-none transition-all duration-300 ${
                  errors.message
                    ? "border border-red-500"
                    : "border border-gray-700 focus:border-yellow-500"
                }`}
              />
              {errors.message && (
                <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-red-500">
                  <CircleAlert size={16} />
                  <span>{errors.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto border border-yellow-500 text-yellow-400 px-6 sm:px-8 py-3 uppercase text-sm tracking-[2px] sm:tracking-[4px] hover:bg-yellow-500 hover:text-black transition duration-300 hover:scale-105"
              >
                Send Message
              </button>

              {successMessage && (
                <div className="mt-6 flex items-center gap-3 rounded-lg border border-green-500 bg-green-500/10 p-3 sm:p-4 text-sm sm:text-base text-green-400">
                  <CircleCheckBig size={20} />
                  <p>{successMessage}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
