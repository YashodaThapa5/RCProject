import React from "react";


export default function HomePage() {
  return (
    <div className="bg-black text-white min-h-screen w-full">
    

      {/* HERO SECTION */}
      <section className="w-full h-[80vh] bg-gradient-to-br from-[#001428] to-black flex items-center justify-center text-center px-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to RC Trail</h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Experience RC drifting, racing, and adventure events across Nepal.
          </p>
          <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-semibold">
            Explore Events
          </button>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1614200187524-c26c4c0f7af9"
              alt="event"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">RC Drift Battle</h3>
            <p className="text-gray-400 text-sm mb-4">Kathmandu • Feb 12, 2025</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1525104885111-6101c4c11b9d"
              alt="event"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">RC Off-road Rally</h3>
            <p className="text-gray-400 text-sm mb-4">Pokhara • Feb 25, 2025</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0a0f18] p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1600359750874-56e7c02d293b"
              alt="event"
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">RC Speed Run Championship</h3>
            <p className="text-gray-400 text-sm mb-4">Butwal • Mar 5, 2025</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="bg-[#04070d] py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose RC Trail?</h2>
        <p className="max-w-2xl mx-auto text-gray-300 mb-10">
          We provide the best RC racing tracks, community events, workshops, and RC
          drift experiences in Nepal.
        </p>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-6 bg-black rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">🏁 Professional Tracks</h3>
            <p className="text-gray-400 text-sm">
              High-quality surfaces built for drifting, racing, and off-road adventure.
            </p>
          </div>
          <div className="p-6 bg-black rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">🎉 Weekly Events</h3>
            <p className="text-gray-400 text-sm">
              Participate in competitions, meet other RC lovers, and join the thrill.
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

      
    </div>
  );
}
