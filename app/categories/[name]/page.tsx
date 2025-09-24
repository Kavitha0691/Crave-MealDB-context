// 'use client';

// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { useParams } from 'next/navigation';
// import { MealSummary } from '@/utils/types';
// import { API_ENDPOINT } from '@/utils/api';

// export default function CategoryDetailPage() {
//   const { name } = useParams<{ name: string }>(); // get category name from URL
//   const [meals, setMeals] = useState<MealSummary[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchMeals = async () => {
//       try {
//         const response = await fetch(`${API_ENDPOINT}filter.php?c=${name}`);
//         const data = await response.json();
//         setMeals(data?.meals ?? []);
//       } catch (error) {
//         console.error('Error fetching meals:', error);
//         setMeals([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (name) {
//       fetchMeals();
//     }
//   }, [name]);

//   if (loading) return <p>Loading meals...</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">
//         Meals in {decodeURIComponent(name)}
//       </h1>
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {meals.map((meal) => (
//           <Link
//             key={meal.idMeal}
//             href={`/meal/${meal.idMeal}`} // ✅ direct to meal detail page
//             className="block p-4 border rounded hover:shadow-lg transition"
//           >
//             <img
//               src={meal.strMealThumb}
//               alt={meal.strMeal}
//               className="w-full h-32 object-cover rounded mb-2"
//             />
//             <p className="text-center font-semibold">{meal.strMeal}</p>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MealSummary } from '@/utils/types';
import { API_ENDPOINT } from '@/utils/api';
import LogInWrapper from '@/components/LogInWrapper';
import { useUserContext } from '@/utils/context';

export default function CategoryDetailPage() {
  const { user } = useUserContext();
  const { name } = useParams<{ name: string }>();
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch(`${API_ENDPOINT}filter.php?c=${name}`);
        const data = await response.json();
        setMeals(data?.meals ?? []);
      } catch (error) {
        console.error('Error fetching meals:', error);
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    if (name) {
      fetchMeals();
    }
  }, [name]);

  if (!user) return <LogInWrapper />;

  return (
    <div className="p-6 bg-gray-200">
      <h2 className="text-2xl font-bold mb-8 text-center">
        Meals in {decodeURIComponent(name)}
      </h2>

      {meals.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {meals.map((meal) => (
            <Link
              key={meal.idMeal}
              href={`/meal/${meal.idMeal}`}
            >
              <div className="bg-white shadow-lg hover:shadow-2xl rounded-2xl overflow-hidden p-2 cursor-pointer transition-transform transform hover:scale-105">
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
        <p className="text-center">No meals found in this category.</p>
      )}
    </div>
  );
}
