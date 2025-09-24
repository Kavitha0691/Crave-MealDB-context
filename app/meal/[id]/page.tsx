'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { API_ENDPOINT } from '@/utils/api';
import { useUserContext } from '@/utils/context';
import { Meal } from '@/utils/types';
import LogInWrapper from '@/components/LogInWrapper';

export default function MealDetailPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const { user, addFavorite, favorites } = useUserContext();

  useEffect(() => {
    if (id) {
      const fetchMeal = async () => {
        try {
          const res = await fetch(`${API_ENDPOINT}lookup.php?i=${id}`);
          const data = await res.json();
          setMeal(data?.meals?.[0] ?? null);
        } catch (err) {
          console.error('Error fetching meal:', err);
        } finally {
          setLoading(false);
        }
      };

      fetchMeal();
    }
  }, [id]);

  if (!user) return <LogInWrapper />;
  if (!meal) return <p className="p-6">No meal found.</p>;

  const alreadySaved = favorites.some(fav => fav.idMeal === meal.idMeal);

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-100 rounded-2xl mt-4 shadow-lg ">
      <div className="grid grid-cols-1 md:grid-cols-2 items-start">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-bold mb-4 text-center ">
            {meal.strMeal}
          </h1>

          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full max-w-xs rounded-2xl shadow-md mb-6"
          />

          <button
            disabled={alreadySaved}
            onClick={() => addFavorite(meal)}
            className={`px-5 py-2.5 rounded-lg text-white font-medium transition w-full md:w-auto 
              ${alreadySaved
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {alreadySaved ? 'Already in Favorites' : 'Add to Favorites'}
          </button>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Instructions</h2>
          <p className="whitespace-pre-line text-gray-700 leading-relaxed">
            {meal.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
}