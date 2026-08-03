import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#181512] text-white px-6">
      <h1 className="text-7xl font-bold text-yellow-500">404</h1>

      <h2 className="text-3xl font-serif mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-300 mt-4 text-center max-w-lg">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 px-6 py-3 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
      >
        Back to Home
      </Link>
    </main>
  );
}