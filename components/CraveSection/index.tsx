import Link from "next/link";
import React from "react";

const CraveSection = () => {
  return (
    <div className="px-6 md:px-12 py-16 bg-gray-100">
      <h2 className="text-4xl font-bold text-center text-gray-900 mb-12 capitalize">
        crave family
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Crave Restaurant
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            At Crave, dining is more than a meal — it’s an experience.
            Our modern interiors blend comfort with elegance, while every dish is
            crafted with passion and precision. From intimate dinners to
            celebratory evenings, we invite you to savor moments that linger long
            after your visit.
          </p>
          <Link href="/categories">
            <button className="px-6 py-3 bg-black text-white font-medium rounded-2xl shadow-md hover:bg-gray-800 transition">
              Explore Menu
            </button>
          </Link>
        </div>
        <div className="relative flex justify-center items-center w-full">
          <img
            src="/Restaurant.jpg"
            alt="Dining area"
            className="rounded-2xl shadow-lg w-4/5 md:w-3/4 lg:w-2/3 h-72 md:h-96 object-cover"
          />
          <img
            src="/dining.jpg"
            alt="Wine bottle"
            className="absolute -bottom-10 left-0 w-3/5 md:w-2/3 lg:w-2/4 h-60 md:h-68 object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default CraveSection;