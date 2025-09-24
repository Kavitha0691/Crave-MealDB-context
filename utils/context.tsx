'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { Meal, UserContextType, UserType } from './types';
import { UserArray } from '../data/users';

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserContextProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const getStoredUsers = (): UserType[] => {
    const stored = localStorage.getItem('allUsers');
    return stored ? JSON.parse(stored) : UserArray;
  };

  const saveUsers = (users: UserType[]) => {
    localStorage.setItem('allUsers', JSON.stringify(users));
  };

  const login = (name: string) => {
    const users = getStoredUsers();
    const found = users.find((user) => user.name === name);
    if (found) {
      setUser(found);
      localStorage.setItem('currentUser', JSON.stringify(found));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateUser = (updatedUser: UserType) => {
    const users = getStoredUsers().map((user) =>
      user.name === updatedUser.name ? updatedUser : user
    );
    saveUsers(users);
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const addFavorite = (meal: Meal) => {
    if (!user) return;

    if (user.favoriteRecipes.some((fav) => fav.idMeal === meal.idMeal)) return;

    const updatedUser = {
      ...user,
      favoriteRecipes: [...user.favoriteRecipes, meal],
    };
    updateUser(updatedUser);
  };

  const removeFavorite = (mealId: string) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      favoriteRecipes: user.favoriteRecipes.filter((meal) => meal.idMeal !== mealId),
    };
    updateUser(updatedUser);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        logout,
        favorites: user?.favoriteRecipes ?? [],
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUserContext must be used inside UserContextProvider');
  return context;
}
