
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Company Information */}
          <div>
            <h2 className="text-2xl font-bold">
              Swift<span className="text-blue-400">Ride</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-300">
              Travel comfortably and safely with SwiftRide.
              Book your shuttle bus tickets easily and enjoy
              a smooth journey to your destination.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-blue-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/trips" className="hover:text-blue-400">
                  Find Trips
                </Link>
              </li>

              <li>
                <Link href="/bookings" className="hover:text-blue-400">
                  My Bookings
                </Link>
              </li>

              <li>
                <Link href="/login" className="hover:text-blue-400">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Contact Us
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>Email: support@swiftride.com</li>
              <li>Phone: +41 00 000 0000</li>
              <li>Location: Switzerland</li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-blue-900 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} SwiftRide.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
