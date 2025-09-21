"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Hero Section */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-extrabold text-blue-600 mb-4">Welcome to My Website</h1>
        <img
          src="https://via.placeholder.com/600x300"
          alt="Hero"
          className="rounded-lg shadow-md mx-auto mb-6"
        />
        <p className="text-lg text-gray-700">
          A modern website built with <span className="font-semibold">Next.js 15, TypeScript</span> and <span className="font-semibold">Tailwind CSS</span>.
        </p>
      </div>
    </div>
  );
};

export default Home;
