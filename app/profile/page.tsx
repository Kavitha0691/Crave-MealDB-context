'use client';
import { useUserContext } from '@/utils/context';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { API_ENDPOINT } from '@/utils/api';
import { Category } from '@/utils/types';
import CraveSection from '@/components/CraveSection';
import RandomRecipe from '@/components/RandomRecipie';
import { X } from "lucide-react";
import BorderImage from '@/components/BorderImage';
import LogInWrapper from '@/components/LogInWrapper';

export default function ProfilePage() {
  const { user, favorites, removeFavorite } = useUserContext();
  const [category, setCategory] = useState<Category | null>(null);

  useEffect(() => {
    const fetchCategory = async () => {
      if (!user?.favoriteCategory) return;
      try {
        const res = await fetch(`${API_ENDPOINT}categories.php`);
        const data = await res.json();
        const found = data.categories.find(
          (c: Category) => c.strCategory === user.favoriteCategory
        );
        setCategory(found ?? null);
      } catch (err) {
        console.error('Error fetching category:', err);
      }
    };

    fetchCategory();
  }, [user?.favoriteCategory]);

  if (!user) return <LogInWrapper />;

  return (
    <>
      <div className="p-6">
        <h2 className="font-semibold text-xl mt-6 mb-6">Saved Meals in {user.name}'s profile </h2>
        {favorites.length === 0 ? (
          <p>No saved meals yet.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {favorites.map((meal) => (
              <li
                key={meal.idMeal}
                className="bg-white rounded-lg shadow p-3 flex flex-col items-center relative"
              >
                <button
                  onClick={() => removeFavorite(meal.idMeal)}
                  className="absolute top-2 right-2 p-1 rounded-full bg-red-500 hover:bg-red-600 text-white"
                >
                  <X size={16} />
                </button>

                <Link href={`/meal/${meal.idMeal}`} className="flex flex-col items-center">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="w-fit  h-40 object-cover rounded-lg mb-2"
                  />
                  <p className="text-blue-800 font-medium hover:underline">
                    {meal.strMeal}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <CraveSection />
      <BorderImage />
      <RandomRecipe />
    </>
  );
}
