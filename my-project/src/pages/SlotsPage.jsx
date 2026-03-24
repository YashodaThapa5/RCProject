import React from "react";
import SlotsPage from "../Components/SlotPage";

const Page = () => {
  return (
    <>
      <div className="bg-gradient-to-r from-[#001a33] to-black py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">🎟️ BOOK YOUR SLOT</h1>
          <p className="text-purple-100 text-lg">
            Reserve your spot for exclusive RC racing events
          </p>
        </div>
      </div>
      <SlotsPage />
    </>
  );
};

export default Page;