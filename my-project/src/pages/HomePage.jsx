import React from "react";

export default function HomePage() {
  return (
    <div className="text-white min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black">
      {/* HERO SECTION */}
      <section
        className="flex items-center justify-center text-center px-6 h-screen 
  bg-[linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.3)),url('https://www.ropecourseindia.com/images/remote-controlled-cars-track-india/remote-control-cars-track-Elements-india.jpg')] 
  bg-cover bg-center"
      >
        <div>
          <h1 className="text-5xl text-white md:text-6xl font-bold mb-4">
            Welcome to RC BattleGround
          </h1>

          <p className="text-white md:text-2xl max-w-2xl mx-auto text-lg">
            Experience RC drifting, racing, and adventure events across Nepal.
          </p>

          <a
            href="/events"
            className="inline-block mt-6 bg-blue-400 hover:bg-blue-500 px-8 py-3 rounded-lg text-lg font-semibold text-black transition"
          >
            Explore Events
          </a>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="bg-[#0a0f18] max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-lg mb-4 h-48 flex items-center justify-center">
              <span className="text-4xl">🏎️</span>
            </div>
            <h3 className="text-xl font-bold mb-2">RC Drift Battle</h3>
            <p className="text-gray-400 mb-4 text-sm">
              High-speed drifting competition
            </p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              <a href="/events" className="text-white">
                View Details
              </a>
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-lg mb-4 h-48 flex items-center justify-center">
              <span className="text-4xl">🏆</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Trophy Rally Race</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Compete for the grand trophy
            </p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              <a href="/events" className="text-white">
                View Details
              </a>
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-lg mb-4 h-48 flex items-center justify-center">
              <span className="text-4xl">🚛</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Construction Challenge</h3>
            <p className="text-gray-400 mb-4 text-sm">Test your RC skills</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              <a href="/events" className="text-white">
                View Details
              </a>
            </button>
          </div>
        </div>

        {/* Book Your Slots CTA */}
      </section>

      {/* FEATURE SECTION */}
      <section className="bg-[#04070d] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose RC BattleGround?</h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-10">
          We provide the best RC racing tracks, community events, workshops, and
          RC drift experiences in Nepal.
        </p>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-black rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              🏁 Professional Tracks
            </h3>
            <p className="text-gray-400 text-sm">
              High-quality surfaces built for drifting, racing, and off-road
              adventure.
            </p>
          </div>
          <div className="p-6 bg-black rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">🎉 Weekly Events</h3>
            <p className="text-gray-400 text-sm">
              Participate in competitions, meet other RC lovers, and join the
              thrill.
            </p>
          </div>
          <div className="p-6 bg-black rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">🛒 RC Store</h3>
            <p className="text-gray-400 text-sm">
              Buy premium RC cars, parts, upgrades, and accessories.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-16 text-center bg-gradient-to-r from-[#001a33] to-black rounded-2xl p-12 border border-blue-500">
        <h3 className="text-3xl font-bold mb-4">Don't Miss Out! 🎯</h3>
        <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
          Limited slots available for our upcoming events. Book your place now
          and join the most exciting RC racing experience!
        </p>
        <a
          href="/slots"
          className="inline-block bg-white hover:bg-gray-100 text-blue-700 font-bold py-4 px-12 rounded-lg text-lg transition transform hover:scale-105"
        >
          📍 Book Your Slots
        </a>
      </div>
    </div>
  );
}
