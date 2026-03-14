import React from "react";

const TicketPage = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">
          Get Your Tickets
        </h1>
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
          <p className="text-slate-600 mb-4">
            Purchase tickets for RC events here.
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold transition">
            Buy Tickets
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketPage;
