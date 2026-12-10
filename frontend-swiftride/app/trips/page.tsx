
"use client";

import { useState } from "react";

const trips = [
  {
    id: 1,
    from: "Zurich",
    to: "Bern",
    departure: "08:00 AM",
    arrival: "09:30 AM",
    date: "2026-12-15",
    price: 25,
    seats: 12,
    duration: "1h 30m",
  },
  {
    id: 2,
    from: "Geneva",
    to: "Lausanne",
    departure: "10:00 AM",
    arrival: "10:45 AM",
    date: "2026-12-15",
    price: 15,
    seats: 8,
    duration: "45m",
  },
  {
    id: 3,
    from: "Basel",
    to: "Zurich",
    departure: "02:00 PM",
    arrival: "03:15 PM",
    date: "2026-12-15",
    price: 20,
    seats: 15,
    duration: "1h 15m",
  },
];

export default function TripsPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const filteredTrips = trips.filter((trip) => {
    return (
      trip.from.toLowerCase().includes(from.toLowerCase()) &&
      trip.to.toLowerCase().includes(to.toLowerCase()) &&
      (!date || trip.date === date)
    );
  });

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-blue-950 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">
          Find Your Perfect Trip
        </h1>
        <p className="mt-3 text-blue-100">
          Search and book your next journey with SwiftRide.
        </p>
      </section>

      {/* Search Form */}
      <section className="mx-auto -mt-8 text-gray-400 max-w-6xl px-6">
        <div className="grid gap-4 rounded-xl bg-white p-6 shadow-lg md:grid-cols-4">
          <div>
            <label className="mb-2 text-black block text-sm font-medium">
              From
            </label>
            <input
              type="text"
              placeholder="Departure city"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-black text-sm font-medium">
              To
            </label>
            <input
              type="text"
              placeholder="Destination city"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-black text-sm font-medium">
              Travel Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setFrom("");
                setTo("");
                setDate("");
              }}
              className="w-full rounded-lg bg-blue-950 p-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Clear Search
            </button>
          </div>
        </div>
      </section>

      {/* Trip List */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Available Trips
          </h2>
          <p className="text-sm text-gray-500">
            {filteredTrips.length} trips found
          </p>
        </div>

        <div className="space-y-5">
          {filteredTrips.length > 0 ? (
            filteredTrips.map((trip) => (
              <div
                key={trip.id}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  {/* Route Information */}
                  <div className="flex flex-1 items-center gap-5">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {trip.departure}
                      </p>
                      <p className="mt-1 text-gray-600">
                        {trip.from}
                      </p>
                    </div>

                    <div className="flex-1 text-center">
                      <p className="text-xs text-gray-500">
                        {trip.duration}
                      </p>
                      <div className="relative my-2 border-t-2 border-dashed border-blue-300">
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-blue-700">
                          🚌
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {trip.arrival}
                      </p>
                      <p className="mt-1 text-gray-600">
                        {trip.to}
                      </p>
                    </div>
                  </div>

                  {/* Trip Details */}
                  <div className="flex flex-wrap items-center justify-between gap-5 border-t pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div>
                      <p className="text-sm text-gray-500">
                        Travel Date
                      </p>
                      <p className="font-medium">{trip.date}</p>

                      <p className="mt-2 text-sm text-green-600">
                        {trip.seats} seats available
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Price per seat
                      </p>
                      <p className="text-2xl font-bold text-blue-950">
                        CHF {trip.price}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800">
                No trips found
              </h3>
              <p className="mt-2 text-gray-500">
                Try another departure city, destination, or date.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
