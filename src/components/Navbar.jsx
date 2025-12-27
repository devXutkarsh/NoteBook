import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold text-blue-600">TravelX</h1>
          <div className="hidden md:flex space-x-8 font-medium">
            <h1 className="hover:text-blue-600">Home</h1>
            <h1 className="hover:text-blue-600">About</h1>
            <h1 className="hover:text-blue-600">Holidays </h1>
            <h1 className="hover:text-blue-600">package </h1>
            <h1 className="hover:text-blue-600">Services </h1>
            <h1 className="hover:text-blue-600">Gallery </h1>
            <h1 className="hover:text-blue-600">Blogs </h1>
            <h1 className="hover:text-blue-600">Contact </h1>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
