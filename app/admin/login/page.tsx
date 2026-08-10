"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  const validate = () => {
    let newErrors = {
      email: "",
      password: "",
    };

    let isValid = true;

    // Email Validation
    if (email.trim() === "") {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
    ) {
      newErrors.email = "Enter a valid email";
      isValid = false;
    }

    // Password Validation
    if (password.trim() === "") {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Login successful!");

        setTimeout(() => {
          router.push("/admin/dashboard");
        }, 1000);
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/Res-slider-1.jpg')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className=" relative z-70 w-full max-w-md rounded-2xl shadow-2xl border border-gray-700 p-10">
          <div className="text-center mb-8">
            <Image
              src="/logo.png"
              alt="Logo"
              width={170}
              height={60}
              className="mx-auto mb-6"
            />
            <h1 className="text-4xl font-bold text-white">Admin Login</h1>

            <p className="text-gray-400 mt-2">
              Sign in to access the dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="text"
                name="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => {
                  const value = e.target.value;
                  setEmail(value);
                  setErrors((prev) => ({
                    ...prev,
                    email:
                      value.trim() === ""
                        ? "Email is required"
                        : /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
                              value,
                            )
                          ? ""
                          : "Enter a valid email",
                  }));
                }}
                className="w-full bg-[#111827] border border-gray-600 rounded-lg px-5 py-4 text-white outline-none focus:border-amber-500 transition"
              />

              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  const value = e.target.value;
                  setPassword(value);

                  setErrors((prev) => ({
                    ...prev,
                    password:
                      value.trim() === ""
                        ? "Password is required"
                        : value.length < 6
                          ? "Password must be at least 6 characters"
                          : "",
                  }));
                }}
                className="w-full bg-[#111827]  border border-gray-700 px-5 py-4 rounded-md text-white outline-none focus:border-yellow-500"
              />

              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-4 rounded-lg transition duration-300"
            >
              Login
            </button>
          </form>
        </div>
      </section>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </>
  );
}
