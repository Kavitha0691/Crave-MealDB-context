"use client";
import { Chef } from "@/utils/types";

export default function ChefCard({ chef }: { chef: Chef }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 text-center hover:shadow-lg transition">
      <img
        src={chef.image}
        alt={chef.name}
        className="w-36 h-36 mx-auto rounded-full object-cover"
      />
      <h3 className="text-lg font-semibold mt-3">{chef.name}</h3>
      <p className="text-sm text-gray-500">{chef.specialty}</p>
    </div>
  );
}
