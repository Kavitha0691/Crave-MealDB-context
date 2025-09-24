"use client";
import { useState, useEffect } from "react";
import { chefsData } from "@/data/chefs";
import ChefCard from "@/components/ChefCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function OurChefs() {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const updateItemsPerPage = () => {
      const width = window.innerWidth;
      if (width < 768) setItemsPerPage(1); 
      else if (width < 1024) setItemsPerPage(2); 
      else setItemsPerPage(3);
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const visibleChefs = chefsData.slice(startIndex, startIndex + itemsPerPage);
  const chefImagePrev = startIndex > 0;
  const chefImageNext = startIndex < chefsData.length - itemsPerPage;

  return (
    <div className="bg-gray-100 pb-8">
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Meet Our Chefs</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setStartIndex(Math.max(startIndex - 1, 0))}
            disabled={!chefImagePrev}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            className={`grid flex-1 gap-6 ${itemsPerPage === 1
                ? "grid-cols-1"
                : itemsPerPage === 2
                  ? "grid-cols-2"
                  : "grid-cols-3"
              }`}
          >
            {visibleChefs.map((chef) => (
              <ChefCard key={chef.id} chef={chef} />
            ))}
          </div>

          <button
            onClick={() =>
              setStartIndex(Math.min(startIndex + 1, chefsData.length - itemsPerPage))
            }
            disabled={!chefImageNext}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}