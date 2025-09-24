'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Category } from '@/utils/types';
import { API_ENDPOINT } from '@/utils/api';
import LogInWrapper from '@/components/LogInWrapper';
import { useUserContext } from '@/utils/context';

export default function CategoriesPage() {
  const { user } = useUserContext();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await fetch(`${API_ENDPOINT}categories.php`);
        const data = await response.json();
        setCategories(data?.categories ?? []);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);

  if (!user) return <LogInWrapper />;

  return (
    <div className="p-6 bg-gray-100 shadow-lg">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900">
        Menu
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.idCategory}
            href={`/categories/${encodeURIComponent(cat.strCategory)}`}
            className="block rounded-xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-transform transform hover:scale-105"
          >
            <div className="relative w-full">
              <img
                src={cat.strCategoryThumb}
                alt={cat.strCategory}
                className="w-full h-56 md:h-60 object-fit"
              />
              <div className="absolute left-0 bottom-0 text-black text-left px-2 pb-2 text-lg md:text-xl font-extrabold">
                {cat.strCategory}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
