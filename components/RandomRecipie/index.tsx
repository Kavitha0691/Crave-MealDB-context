'use client'

import { useEffect, useState } from 'react'
import { Meal } from '@/utils/types'
import { API_ENDPOINT } from '@/utils/api'

export default function RandomRecipe() {
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const mealPromises = Array.from({ length: 14 }).map(async () => {
          const res = await fetch(`${API_ENDPOINT}random.php`)
          const data = await res.json()
          return data?.meals?.[0]
        })
        const results = await Promise.all(mealPromises)
        setMeals(results.filter(Boolean))
      } catch {
        setError('Failed to fetch meals.')
      } finally {
        setLoading(false)
      }
    }

    fetchMeals()
  }, [])

  if (loading) return <p>Loading recipes...</p>
  if (error) return <p className="text-red-500">{error}</p>

  const scrollingMeals = [...meals, ...meals]

  return (
    <div className="overflow-hidden w-full p-4">
      <div
        className="flex gap-4 whitespace-nowrap animate-[scroll_30s_linear_infinite] hover:[animation-play-state:paused]"
      >
        {scrollingMeals.map((meal, idx) => (
          <div
            key={`${meal.idMeal}-${idx}`}
            className="w-64 flex-shrink-0 bg-white rounded shadow overflow-hidden"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-48 object-cover"
            />
            <h2 className="text-center font-semibold p-2">{meal.strMeal}</h2>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}