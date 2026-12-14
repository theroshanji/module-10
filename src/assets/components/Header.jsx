import { NavLink } from "react-router-dom";

import {
  Clapperboard,
  Search,
  Heart,
  List,
  User,
} from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-950 border-b border-slate-800 text-white sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}

        <NavLink to="/" className="text-2xl font-bold text-indigo-400">
          CineBook
        </NavLink>


        {/* Navigation Links */}

        <div className="hidden md:flex items-center gap-8">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "text-indigo-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Search
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Favorites
          </NavLink>

          <NavLink
            to="/lists"
            className={({ isActive }) =>
              isActive
                ? "text-indigo-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            My Lists
          </NavLink>

        </div>


        {/* Account Button */}

        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition">

          <User size={18} />

          <span>My Account</span>

        </button>

      </div>

    </header>
  );
}