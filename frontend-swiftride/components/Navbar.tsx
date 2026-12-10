
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-950">
          Swift<span className="text-blue-500">Ride</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/trips"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            Find Trips
          </Link>

          <Link
            href="/bookings"
            className="font-medium text-gray-700 transition hover:text-blue-600"
          >
            My Bookings
          </Link>
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden font-medium text-gray-700 transition hover:text-blue-600 sm:block"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-blue-950 px-5 py-2.5 font-medium text-white transition hover:bg-blue-800"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </nav>
  );
}
