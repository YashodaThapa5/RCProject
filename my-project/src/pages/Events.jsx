import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  // Booking states
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ================= FETCH EVENTS =================
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      const res = await axios.get("http://127.0.0.1:8000/api/events/");
      return Array.isArray(res.data)
        ? res.data
        : res.data.results || res.data.data || [];
    },
  });

  // ================= FETCH CATEGORIES =================
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axios.get("http://127.0.0.1:8000/api/categories/");
      return Array.isArray(res.data)
        ? res.data
        : res.data.results || res.data.data || [];
    },
  });

  // ================= BOOKING MUTATION =================
  const bookingMutation = useMutation({
    mutationFn: async (bookingData) => {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/bookings/",
        bookingData
      );
      return res.data;
    },
    onSuccess: () => {
      toast.success("Booking successful 🎉");
      setShowModal(false);
      setSelectedDate("");
      setSelectedTime("");
    },
    onError: (error) => {
      console.error(error.response?.data);
      toast.error("Booking failed ❌");
    },
  });

  // ================= HANDLE BOOKING =================
  const handleSubmitBooking = (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      toast.error("Select date and time");
      return;
    }

    const bookingData = {
      event: selectedEvent.id, // ⚠️ match your backend field
      booking_date: selectedDate,
      booking_time: selectedTime,
    };

    bookingMutation.mutate(bookingData);
  };

  // ================= FILTER =================
  const filteredEvents = selectedCategory
    ? events.filter(
        (event) =>
          event.category?.name === selectedCategory ||
          event.category === selectedCategory
      )
    : events;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <div className="bg-blue-700 py-12 text-center">
        <h1 className="text-4xl font-bold">🎉 RC Events</h1>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* FILTER */}
        <div className="mb-6 flex gap-4">
          <select
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-gray-800 p-2 rounded"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        {/* EVENTS */}
        {eventsLoading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div key={event.id} className="bg-gray-900 p-4 rounded-lg">
                <h2 className="text-xl font-bold">{event.name}</h2>
                <p className="text-gray-400">{event.description}</p>

                <button
                  onClick={() => {
                    setSelectedEvent(event);
                    setShowModal(true);
                  }}
                  className="mt-4 w-full bg-blue-600 py-2 rounded hover:bg-blue-700"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= MODAL ================= */}
      {showModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded-lg w-80">
            <h2 className="text-xl font-bold mb-4">
              Book: {selectedEvent.name}
            </h2>

            <form onSubmit={handleSubmitBooking}>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full mb-3 p-2 border"
              />

              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full mb-3 p-2 border"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded"
              >
                Confirm Booking
              </button>
            </form>

            <button
              onClick={() => setShowModal(false)}
              className="mt-3 text-red-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;