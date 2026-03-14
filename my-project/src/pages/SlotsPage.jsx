import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiRequest } from "../utils/apiRequest";

const SlotsPage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Fetching slots data from backend
  const { data: slots = [], isLoading: slotsLoading } = useQuery({
    queryKey: ["slots"],
    queryFn: async () => {
      const response = await axios.get("http://127.0.0.1:8000/api/slots/");
      // Handle both array and object responses
      return Array.isArray(response.data)
        ? response.data
        : response.data.results || response.data.data || [];
    },
    onError: (error) => {
      console.error("Error fetching slots:", error);
    },
  });

  const handleBookSlot = (slot) => {
    setSelectedSlot(slot);
    setSelectedTime("");
    setSelectedDate("");
    setShowModal(true);
  };

  // Booking mutation
  const bookingMutation = useMutation({
    mutationFn: async (bookingData) => {
      console.log("📨 About to POST to /api/bookings/");
      console.log("📊 Data object:", bookingData);
      console.log("📄 JSON stringified:", JSON.stringify(bookingData));

      const response = await apiRequest.post("/api/bookings/", bookingData);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Booking created successfully!");
      setShowModal(false);
      setSelectedSlot(null);
    },
    onError: (error) => {
      console.error("❌ Booking error:", error.response?.data);
      toast.error(
        error.response?.data?.detail ||
          error.response?.data?.message ||
          "Booking failed",
      );
    },
  });

  const handleSubmitBooking = async (e) => {
    e.preventDefault();

    if (!selectedDate) {
      toast.error("Please select a booking date");
      return;
    }

    if (!selectedTime) {
      toast.error("Please select a time slot");
      return;
    }

    const bookingData = {
      slot: selectedSlot.id,
      booking_date: selectedDate,
      booking_time: selectedTime,
    };

    console.log("📤 Sending booking data:", JSON.stringify(bookingData));
    bookingMutation.mutate(bookingData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">🎫 Slot Booking</h1>
          <p className="text-purple-100 text-lg">
            Reserve your spot for exclusive RC racing events
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Slots List */}
        <div>
          {slotsLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
                <p className="text-gray-400 mt-4">Loading slots...</p>
              </div>
            </div>
          ) : slots && slots.length > 0 ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  All Available Slots{" "}
                  <span className="text-purple-400">({slots.length})</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 transform hover:-translate-y-2"
                  >
                    {/* Slot Header */}
                    <div className="relative h-32 bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center overflow-hidden">
                      <div className="text-5xl opacity-40">🏁</div>
                      <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Slot #{slot.id}
                      </div>
                    </div>

                    {/* Slot Details */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">
                        {slot.slotTitle || "Slot Name"}
                      </h3>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {slot.description || "Slot description"}
                      </p>

                      {/* Slot Info */}
                      <div className="space-y-3 mb-6 text-sm text-gray-300">
                        {slot.times && Array.isArray(slot.times) && (
                          <div className="flex items-center gap-2">
                            <span className="text-purple-400">⏰</span>
                            <span className="text-xs">
                              {slot.times.join(", ")}
                            </span>
                          </div>
                        )}

                        {slot.maximumseats && (
                          <div className="flex items-center gap-2">
                            <span className="text-green-400">🪑</span>
                            <span>{slot.maximumseats} seats per time slot</span>
                          </div>
                        )}

                        {slot.price && (
                          <div className="flex items-center gap-2">
                            <span className="text-green-400">💰</span>
                            <span className="font-semibold">
                              ₹{parseFloat(slot.price).toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Button */}
                      <button
                        onClick={() => handleBookSlot(slot)}
                        className="w-full font-bold py-3 px-4 rounded-lg transition-all duration-200 transform bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white hover:scale-105"
                      >
                        Book Now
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
                <p className="text-xl text-gray-300 mb-2">No slots found</p>
                <p className="text-gray-400">
                  Check back later for more slot offerings
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && selectedSlot && (
        <div className="fixed inset-0 bg-transparent backdrop-blur-2xl bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-xl border border-gray-700 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Book Your Slot</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Slot Info Display */}
              <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
                <h3 className="font-bold text-lg mb-2">
                  {selectedSlot.slotTitle}
                </h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Price:</span>
                    <span className="font-semibold text-green-400">
                      ₹{parseFloat(selectedSlot.price).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max Seats per Time:</span>
                    <span className="font-semibold">
                      {selectedSlot.maximumseats}
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                {/* Booking Date */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Booking Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>

                {/* Time Slot Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Select Time Slot <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
                    required
                  >
                    <option value="">Choose a time</option>
                    {selectedSlot.times && Array.isArray(selectedSlot.times) ? (
                      selectedSlot.times.map((time, idx) => (
                        <option key={idx} value={time}>
                          {time}
                        </option>
                      ))
                    ) : (
                      <option disabled>No times available</option>
                    )}
                  </select>
                </div>

                {/* Total Price */}
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Price:</span>
                    <span className="text-2xl font-bold text-green-400">
                      ₹{parseFloat(selectedSlot.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={bookingMutation.isPending}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50"
                  >
                    {bookingMutation.isPending
                      ? "Booking..."
                      : "Confirm Booking"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlotsPage;
