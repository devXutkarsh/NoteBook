import React from "react";
import Navbar from "../components/Navbar.jsx";
function Hero() {
  return (
    <>
      <Navbar />
      <section
        className="relative h-[80vh] bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-orange-400 tracking-wide">
            Travel & Adventures
          </h1>

          {/* underline effect */}
          <div className="w-64 h-1 bg-white mx-auto mt-2 mb-6"></div>

          <p className="text-white text-xl md:text-3xl font-light">
            Where Would You Like To Go?
          </p>
        </div>
      </section>
    </>
  );
}

export default Hero;
