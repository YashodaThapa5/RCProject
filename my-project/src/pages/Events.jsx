import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  // fetching events data from backend
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const response = await axios.get("http://127.0.0.1:8000/api/events/");
      // Handle both array and object responses
      return Array.isArray(response.data)
        ? response.data
        : response.data.results || response.data.data || [];
    },
    onError: (error) => {
      console.error("Error fetching events:", error);
    },
  });

  // fetching categories from backend
  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await axios.get("http://127.0.0.1:8000/api/categories/");
      // Handle both array and object responses
      return Array.isArray(response.data)
        ? response.data
        : response.data.results || response.data.data || [];
    },
    onError: (error) => {
      console.error("Error fetching categories:", error);
    },
  });

  // Filter events by selected category (handle null categories)
  const filteredEvents = selectedCategory
    ? events.filter(
        (event) =>
          event.category?.name === selectedCategory ||
          event.category === selectedCategory,
      )
    : events;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">🎉 RC Events</h1>
          <p className="text-blue-100 text-lg">
            Discover and join exciting RC racing events happening near you
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter Section */}
        <div className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <div>
            <h2 className="text-2xl font-bold mb-2">Filter Events</h2>
            <p className="text-gray-400">Browse events by category</p>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <label htmlFor="category" className="font-semibold text-gray-300">
              Category:
            </label>
            <select
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
              name="category"
              id="category"
              disabled={categoriesLoading}
              className="bg-gray-700 border border-gray-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="">All Categories</option>
              {categories && categories.length > 0 ? (
                categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))
              ) : (
                <option disabled>No categories available</option>
              )}
            </select>
          </div>
        </div>

        {/* Events List */}
        <div>
          {eventsLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="text-gray-400 mt-4">Loading events...</p>
              </div>
            </div>
          ) : filteredEvents && filteredEvents.length > 0 ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  {selectedCategory
                    ? `${selectedCategory} Events`
                    : "All Events"}{" "}
                  <span className="text-blue-400">
                    ({filteredEvents.length})
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2"
                  >
                    {/* Event Image */}
                    <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center overflow-hidden">
                      <div className="text-6xl opacity-40">🏎️</div>
                      {event.image && (
                        <img
                          src={event.image}
                          alt={event.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {event.category || "RC Event"}
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {event.name}
                      </h3>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {event.description}
                      </p>

                      {/* Event Info */}
                      <div className="space-y-2 mb-6 text-sm text-gray-300">
                        {event.event_date && (
                          <div className="flex items-center gap-2">
                            <span className="text-blue-400">📅</span>
                            <span>
                              {new Date(event.event_date).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                        {event.event_seats && (
                          <div className="flex items-center gap-2">
                            <span className="text-blue-400">🪑</span>
                            <span>{event.event_seats} seats available</span>
                          </div>
                        )}
                        {event.price && (
                          <div className="flex items-center gap-2">
                            <span className="text-green-400">💰</span>
                            <span>
                              ₹{parseFloat(event.price).toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Button */}
                      <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-xl text-gray-300 mb-2">No events found</p>
                <p className="text-gray-400">
                  {selectedCategory
                    ? `No events in the ${selectedCategory} category`
                    : "Check back later for upcoming events"}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
