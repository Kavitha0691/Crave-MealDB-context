'use client';

import { useState } from 'react';
import { useUserContext } from '@/utils/context';
import Image from 'next/image';
import { UserArray } from '@/data/users';
import { ChevronDown } from "lucide-react";

export default function LogInForm() {
  const [name, setName] = useState('');
  const [showUsers, setShowUsers] = useState(false);
  const { login } = useUserContext();

  return (
    <>
      <div className="relative flex items-center justify-center min-h-screen">
        <Image
          src="/Restaurant.jpg"
          alt="Background"
          fill
          className="object-cover -z-10"
          priority
        />
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg flex flex-col items-center w-80">
          <h2 className="font-bold text-xl text-gray-700">Welcome to Crave</h2>

          <div className="bg-white rounded-full p-2 shadow-md mt-4">
            <Image
              src="/UserIcon.png"
              alt="User Icon"
              width={30}
              height={30}
              className="object-contain"
            />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              login(name);
            }}
            className="flex flex-col items-center gap-2 w-full relative"
          >
            <label
              className="text-gray-500 font-medium text-center mt-1"
              htmlFor="username"
            >
              User
            </label>

            <div className="relative w-full">
              <input
                id="username"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter username"
                className="w-full border rounded p-2 focus:outline-none focus:ring-1 focus:ring-blue-200"
                onFocus={() => setShowUsers(true)}
              />
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer select-none"
                onClick={() => setShowUsers((prev) => !prev)}
              >
                <ChevronDown size={18} />
              </span>

              {showUsers && (
                <div className="absolute top-11 left-0 bg-white border rounded-lg shadow-lg w-full z-50 max-h-60 overflow-y-auto">
                  {UserArray.map((user) => (
                    <button
                      key={user.name}
                      type="button"
                      className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100"
                      onClick={() => {
                        setName(user.name);
                        setShowUsers(false);
                      }}
                    >
                      {user.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white px-4 py-2 rounded mt-2 hover:bg-blue-600 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>

    </>
  );
}
