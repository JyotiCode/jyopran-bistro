"use client";


import Link from "next/link";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#181512] text-white px-6">
      <h1 className="text-7xl font-bold text-yellow-500">
        500
      </h1>

      <h2 className="text-3xl font-serif mt-4">
        Something went wrong
      </h2>

      <p className="text-gray-300 mt-4 text-center max-w-lg">
        Sorry, something unexpected happened. Please try again later.
      </p>

      <div className="flex gap-4 mt-8">
        <button
          onClick={reset}
          className="px-6 py-3 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}