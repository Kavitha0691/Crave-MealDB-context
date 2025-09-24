"use client";

import Link from "next/link";
import { navItems } from "@/data/navItems";
import { useUserContext } from "@/utils/context";
import { User, LogOut } from "lucide-react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import HamburgerMenu from "./HamburgerMenu";

export default function Navigation() {
  const { user, logout } = useUserContext();
  const [showUserTooltip, setShowUserTooltip] = useState(false);
  const [showLogoutTooltip, setShowLogoutTooltip] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.replace("/");
    setIsOpen(false);
  };

  if (!user) return null;

  return (
    <>
      <nav className="flex items-center justify-between p-6 bg-gray-200 shadow-lg relative">
        <div className="lg:hidden">
          <HamburgerMenu isOpen={isOpen} toggleMenu={() => setIsOpen(!isOpen)} />
        </div>

        <ul
          className={`flex flex-col absolute top-20 left-0 w-full z-50 bg-gray-50 shadow-xl p-6 space-y-8 transform transition-transform duration-700 ease-in-out
    ${isOpen ? "translate-x-0 min-h-[calc(100vh-4rem)]" : "-translate-x-full"} 
    lg:static lg:flex-row lg:space-y-0 lg:space-x-6 lg:translate-x-0 lg:shadow-none lg:bg-transparent lg:p-0 lg:min-h-0`}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`relative inline-block text-black font-medium text-xl mr-40
    after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-red-500 
    after:transition-all after:duration-400 after:ease-out 
    hover:after:w-full
    focus:after:w-full 
    ${pathname === item.href ? "after:w-full" : ""}`}
                >
                  {item.label}
                </Link>

              </li>

            );
          })}
        </ul>

        <div className="flex items-center gap-10 ml-auto mr-4">
          <div
            className="relative"
            onClick={() => setShowUserTooltip((prev) => !prev)}
            onMouseEnter={() => window.innerWidth >= 1024 && setShowUserTooltip(true)}
            onMouseLeave={() => window.innerWidth >= 1024 && setShowUserTooltip(false)}
          >
            <User className="w-6 h-6 text-gray-700 cursor-pointer" />
            {showUserTooltip && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 text-sm bg-black text-white rounded whitespace-nowrap z-50">
                {user.name}
              </div>
            )}
          </div>

          <div
            className="relative"
            onClick={handleLogout}
            onMouseEnter={() => window.innerWidth >= 1024 && setShowLogoutTooltip(true)}
            onMouseLeave={() => window.innerWidth >= 1024 && setShowLogoutTooltip(false)}
          >
            <LogOut className="w-6 h-6 text-red-500 cursor-pointer" />
            {showLogoutTooltip && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 text-sm bg-black text-white rounded whitespace-nowrap z-50">
                Logout
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
