import React from 'react'

const Events = () => {
  return (
    <div className="bg-[#091936] text-black min-h-screen w-full">
      {/* UPCOMING EVENTS */}
      <section className=" max-w-7xl mx-auto py-16 px-6">
        <><h2 className="text-3xl text-white font-bold mb-8">Upcoming Events</h2><div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1614200187524-c26c4c0f7af9"
              alt="event"
              className="rounded-lg mb-4" />
            <h3 className="text-xl font-bold mb-2">RC Drift Battle</h3>
            <p className="text-gray-400 text-sm mb-4">HomeBattle • Feb 12, 2026</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1525104885111-6101c4c11b9d"
              alt="event"
              className="rounded-lg mb-4" />
            <h3 className="text-xl font-bold mb-2">Trophy Rally Race</h3>
            <p className="text-gray-400 text-sm mb-4">HomeBattle• Feb 25, 2026</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-xl border border-gray-800 hover:border-gray-600 transition">
            <img
              src="https://images.unsplash.com/photo-1600359750874-56e7c02d293b"
              alt="Dozer"
              className="rounded-lg mb-4" />
            <h3 className="text-xl font-bold mb-2">Construction Challenge</h3>
            <p className="text-gray-400 text-sm mb-4">HomeBattle• Mar 5, 2026</p>
            <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              View Details
            </button>
          </div>
        </div></>
      </section>
      </div>
  )
}

export default Events