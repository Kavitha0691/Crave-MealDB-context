export interface UserContextType {
  user: UserType | null;
  login: (name: string) => void;
  logout: () => void;
  favorites: Meal[];
  addFavorite: (meal: Meal) => void;
  removeFavorite: (mealId: string) => void;
}

export interface HamburgerList {
  isOpen: boolean;
  toggleMenu: () => void;
}

export interface User {
  id: number;
  name: string;
}

export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface Meal extends MealSummary {
  strInstructions: string;
}

export interface UserType {
  name: string;
  favoriteCategory: string | null;
  favoriteRecipes: Meal[];
}

export interface Chef {
  id: number;
  name: string;
  image: string;
  specialty: string;
}