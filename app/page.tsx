'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUserContext } from '@/utils/context';
import { MealSummary } from '@/utils/types';
import LogInWrapper from '../components/LogInWrapper';
import { API_ENDPOINT } from '@/utils/api';

export default function HomePage() {
  const { user } = useUserContext();
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchFavoriteCategoryMeals = async (category: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_ENDPOINT}filter.php?c=${category}`);
      const data = await response.json();
      setMeals(data?.meals ?? []);
    } catch (error) {
      console.error('Error fetching meals:', error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.favoriteCategory) {
      fetchFavoriteCategoryMeals(user.favoriteCategory);
    }
  }, [user?.favoriteCategory]);

  if (!user) return <LogInWrapper />;

  return (
    <>
      <div className="p-6 bg-gray-100">
        <h3 className="text-3xl text-gray-800 font-bold mb-8 mt-8 flex justify-center items-center capitalize">welcome to crave, {user.name}!</h3>

        {user.favoriteCategory ? (
          <div>
            <p className="text-xl font-semibold mb-6 justify-center text-center">
              A fresh take on your favorite dishes in your favorite category "{user.favoriteCategory}"
            </p>

            {loading ? (
              <p>Loading meals...</p>
            ) : meals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {meals.map((meal) => (
                  <Link
                    key={meal.idMeal}
                    href={`/meal/${meal.idMeal}`}
                  >
                    <div className="shadow-lg bg-white hover:shadow-2xl rounded-2xl overflow-hidden p-2 cursor-pointer transition-transform transform hover:scale-105">
                      <img
                        src={meal.strMealThumb}
                        alt={meal.strMeal}
                        className="w-full h-60 md:h-72 object-cover rounded mb-2"
                      />
                      <p className="text-center font-semibold h-12 flex items-center justify-center">
                        {meal.strMeal}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p>No meals found in this category.</p>
            )}
          </div>
        ) : (
          <p>You have no favorite category selected.</p>
        )}
      </div>

    </>
  );
}
